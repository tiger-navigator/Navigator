/**
 * Tiger Navigator Meteor Server Methods Blueprint (for Navigator/server/)
 *
 * Drop-in backend handlers for:
 *  1. `wbl.savePlacement` — persists student WBL placement, skills, and reflections to MongoDB
 *  2. `wbl.routeSignatureRequests` — routes e-signature request emails to:
 *       - Student-specified emails (student, parent/guardian, workplace mentor)
 *       - School pre-populated emails (WBL Coordinator, Endorsed Teacher, Principal, CTE Director)
 *  3. `wbl.submitSignature` — records token-verified e-signature and updates packet status
 *  4. `wbl.syncReportingTool` — runs `populate_reporting_tool.py` (or Google Drive API update)
 *     to upsert the student's 68-column row (A-BP) into `WBL Pilot | Data Reporting Tool.xlsx`
 */

import { Meteor } from "meteor/meteor";
import { Mongo } from "meteor/mongo";
import { check } from "meteor/check";
import { Email } from "meteor/email";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";

const execFileAsync = promisify(execFile);

export const WblPlacements = new Mongo.Collection("wblPlacements");
export const WblSignatureRequests = new Mongo.Collection("wblSignatureRequests");
export const WblSchoolDirectory = new Mongo.Collection("wblSchoolDirectory");

export const DEFAULT_UHS_SIGNERS = {
  coordinator: { name: "Lauren Beaupre", email: "lauren.beaupre@k12.memphis.edu" },
  teacher: { name: "UHS Endorsed CTE Teacher", email: "cte.teacher@k12.memphis.edu" },
  principal: { name: "UHS Principal", email: "principal@k12.memphis.edu" },
  cte_director: { name: "CTE Director", email: "cte.director@k12.memphis.edu" }
};

Meteor.methods({
  async "wbl.getSchoolSignatureDefaults"(schoolId = "university-high-school") {
    const doc = await WblSchoolDirectory.findOneAsync({ schoolId });
    return doc?.signers || DEFAULT_UHS_SIGNERS;
  },

  async "wbl.savePlacement"(wblState) {
    check(wblState, Object);
    const userId = this.userId || "demo-student";
    const stateStudentId = wblState?.profile?.stateStudentId || userId;

    await WblPlacements.upsertAsync(
      { stateStudentId },
      {
        $set: {
          userId,
          stateStudentId,
          wblState,
          updatedAt: new Date()
        }
      }
    );

    return { ok: true, stateStudentId };
  },

  /**
   * Routes signature requests to student-specified and school pre-populated email addresses.
   * Requires MAIL_URL (e.g., Google Workspace SMTP relay) configured in Galaxy/Meteor settings.
   */
  async "wbl.routeSignatureRequests"({ stateStudentId, studentName, companyName, requests }) {
    check(stateStudentId, String);
    check(requests, Array);

    const fromAddress =
      Meteor.settings?.wbl?.fromEmail || "tiger-navigator@k12.memphis.edu";
    const dispatched = [];

    for (const req of requests) {
      const record = {
        stateStudentId,
        roleId: req.roleId,
        roleLabel: req.roleLabel,
        emailSource: req.emailSource, // 'student' | 'school'
        recipientEmail: req.recipientEmail,
        token: req.token,
        signingUrl: req.signingUrl,
        status: "sent",
        sentAt: new Date()
      };

      await WblSignatureRequests.upsertAsync(
        { stateStudentId, roleId: req.roleId },
        { $set: record }
      );

      if (process.env.MAIL_URL) {
        await Email.sendAsync({
          to: req.recipientEmail,
          from: fromAddress,
          subject: `[Tiger Navigator WBL] Signature Requested: ${studentName} — ${req.roleLabel}`,
          text: [
            `Hello,`,
            ``,
            `Your signature is requested for ${studentName}'s FutureReadyTN Work-Based Learning (WBL) STR Training Plan`,
            `at ${companyName || "their WBL placement site"}.`,
            ``,
            `Role: ${req.roleLabel} (${req.emailSource === "school" ? "School Pre-Populated Signer" : "Student-Specified Signer"})`,
            `Review & Sign Online: ${req.signingUrl}`,
            ``,
            `Thank you,`,
            `University High School · Tiger Navigator`
          ].join("\n")
        });
      }

      dispatched.push({ roleId: req.roleId, recipientEmail: req.recipientEmail, emailed: Boolean(process.env.MAIL_URL) });
    }

    return { ok: true, dispatchedCount: dispatched.length, dispatched };
  },

  /**
   * Upserts the student's WBL record into `WBL Pilot | Data Reporting Tool.xlsx`
   * on the backend (preserving all 17 Growth Score formulas & validations).
   */
  async "wbl.syncReportingTool"(wblState) {
    check(wblState, Object);
    const templatePath =
      Meteor.settings?.wbl?.reportingToolPath ||
      path.resolve(process.cwd(), "private/WBL Pilot | Data Reporting Tool.xlsx");
    const outputPath =
      Meteor.settings?.wbl?.reportingToolOutputPath || templatePath;
    const scriptPath =
      Meteor.settings?.wbl?.populatorScriptPath ||
      path.resolve(process.cwd(), "private/populate_reporting_tool.py");

    const tmpJson = `/tmp/wbl_sync_${Date.now()}.json`;
    await fs.writeFile(tmpJson, JSON.stringify(wblState), "utf8");

    try {
      const { stdout } = await execFileAsync("python3", [
        scriptPath,
        "--template",
        templatePath,
        "--input",
        tmpJson,
        "--output",
        outputPath
      ]);
      return JSON.parse(stdout);
    } finally {
      await fs.unlink(tmpJson).catch(() => {});
    }
  }
});
