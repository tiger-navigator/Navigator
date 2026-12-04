import { Meteor } from "meteor/meteor";
import { Accounts } from "meteor/accounts-base";
import { ServiceConfiguration } from "meteor/service-configuration";

const DEFAULT_ALLOWED_DOMAINS = ["k12.memphis.edu"];
const VALID_ROLES = new Set(["student", "educator"]);

function parseAllowedDomains() {
  const fromSettings = Meteor.settings?.google?.allowedDomains;
  if (Array.isArray(fromSettings) && fromSettings.length > 0) {
    return fromSettings
      .map((d) => String(d).trim().toLowerCase())
      .filter(Boolean);
  }

  const fromEnv = process.env.GOOGLE_ALLOWED_DOMAINS;
  if (fromEnv) {
    const parsed = fromEnv
      .split(",")
      .map((d) => d.trim().toLowerCase())
      .filter(Boolean);
    if (parsed.length > 0) return parsed;
  }

  return DEFAULT_ALLOWED_DOMAINS;
}

function getGoogleOAuthConfig() {
  const settingsGoogle = Meteor.settings?.google || {};
  const clientId = String(
    process.env.GOOGLE_CLIENT_ID || settingsGoogle.clientId || ""
  ).trim();
  const secret = String(
    process.env.GOOGLE_CLIENT_SECRET || settingsGoogle.secret || ""
  ).trim();
  const loginStyle = String(
    process.env.GOOGLE_LOGIN_STYLE || settingsGoogle.loginStyle || "popup"
  ).trim();
  const allowedDomains = parseAllowedDomains();

  const isPlaceholder = (val) =>
    !val || val.startsWith("REPLACE_WITH_") || val === "YOUR_GOOGLE_CLIENT_ID" || val === "YOUR_GOOGLE_CLIENT_SECRET";

  const configured = !isPlaceholder(clientId) && !isPlaceholder(secret);

  return {
    clientId,
    secret,
    loginStyle: loginStyle === "redirect" ? "redirect" : "popup",
    allowedDomains,
    configured,
  };
}

function extractDomain(email) {
  if (typeof email !== "string") return "";
  const parts = email.trim().toLowerCase().split("@");
  return parts.length === 2 ? parts[1] : "";
}

function isAllowedEmail(email, allowedDomains) {
  const domain = extractDomain(email);
  return Boolean(domain) && allowedDomains.includes(domain);
}

function formatDomainsList(allowedDomains) {
  return allowedDomains.map((d) => `@${d}`).join(", ");
}

function assertAllowedGoogleAccount(googleService, allowedDomains) {
  const email = googleService?.email ? String(googleService.email).trim().toLowerCase() : "";
  const verified = Boolean(googleService?.verified_email);

  if (!email || !verified) {
    throw new Meteor.Error(
      "email-not-verified",
      "Your Google account must have a verified email address to sign in."
    );
  }

  if (!isAllowedEmail(email, allowedDomains)) {
    throw new Meteor.Error(
      "domain-not-allowed",
      `Only ${formatDomainsList(allowedDomains)} Google accounts are permitted to sign in.`
    );
  }
}

export async function initializeGoogleAuth() {
  const config = getGoogleOAuthConfig();

  if (config.configured) {
    await ServiceConfiguration.configurations.upsertAsync(
      { service: "google" },
      {
        $set: {
          clientId: config.clientId,
          secret: config.secret,
          loginStyle: config.loginStyle,
        },
      }
    );
    console.log(
      `[Auth] Google OAuth configured (allowed domains: ${formatDomainsList(config.allowedDomains)})`
    );
  } else {
    await ServiceConfiguration.configurations.removeAsync({ service: "google" });
    const rootUrl = (process.env.ROOT_URL || "http://localhost:3000").replace(/\/$/, "");
    console.warn(
      `[Auth] Google OAuth credentials not set. Add google.clientId & google.secret to settings.json (or set GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET). Authorized redirect URI: ${rootUrl}/_oauth/google`
    );
  }

  // Prevent clients from directly editing their own user document (e.g., role escalation).
  if (typeof Meteor.users.deny === "function") {
    Meteor.users.deny({
      insert() {
        return true;
      },
      update() {
        return true;
      },
      remove() {
        return true;
      },
    });
  }

  Accounts.onCreateUser((options, user) => {
    const allowedDomains = parseAllowedDomains();
    const google = user.services?.google;

    if (!google) {
      throw new Meteor.Error(
        "google-sso-required",
        "Accounts must be created via Google Single Sign-On."
      );
    }

    assertAllowedGoogleAccount(google, allowedDomains);

    const email = String(google.email).trim().toLowerCase();
    const fullName = String(
      google.name || options?.profile?.name || email.split("@")[0]
    ).trim();
    const firstName = String(
      google.given_name || fullName.split(/\s+/)[0] || fullName
    ).trim();
    const lastName = String(
      google.family_name || fullName.split(/\s+/).slice(1).join(" ") || ""
    ).trim();

    user.emails = [{ address: email, verified: Boolean(google.verified_email) }];
    // Roles are managed in MongoDB on the `users` collection; all new users default to "student".
    user.role = "student";
    user.profile = {
      ...(options?.profile || {}),
      name: fullName,
      firstName,
      lastName,
      email,
      picture: google.picture || "",
      hd: google.hd || extractDomain(email),
    };

    return user;
  });

  Accounts.validateLoginAttempt((attempt) => {
    if (!attempt.allowed) return false;

    const allowedDomains = parseAllowedDomains();

    if (attempt.type === "google" && attempt.user) {
      const google = attempt.user.services?.google;
      assertAllowedGoogleAccount(google, allowedDomains);
    }

    return true;
  });

  Meteor.publish("auth.currentUser", function publishCurrentUser() {
    if (!this.userId) {
      return this.ready();
    }

    return Meteor.users.find(
      { _id: this.userId },
      {
        fields: {
          role: 1,
          profile: 1,
          emails: 1,
          "services.google.email": 1,
          "services.google.name": 1,
          "services.google.given_name": 1,
          "services.google.picture": 1,
        },
      }
    );
  });

  Meteor.methods({
    "auth.getConfigStatus"() {
      const current = getGoogleOAuthConfig();
      const rootUrl = (process.env.ROOT_URL || "http://localhost:3000").replace(/\/$/, "");
      return {
        configured: current.configured,
        allowedDomains: current.allowedDomains,
        loginStyle: current.loginStyle,
        redirectUri: `${rootUrl}/_oauth/google`,
      };
    },

    async "auth.setUserRole"(targetEmail, nextRole) {
      if (!this.userId) {
        throw new Meteor.Error("not-authorized", "You must be signed in.");
      }

      const caller = await Meteor.users.findOneAsync(
        { _id: this.userId },
        { fields: { role: 1 } }
      );
      if (!caller || caller.role !== "educator") {
        throw new Meteor.Error(
          "forbidden",
          "Only users with the educator role can update user roles."
        );
      }

      if (typeof targetEmail !== "string" || !targetEmail.trim()) {
        throw new Meteor.Error("invalid-email", "Provide a valid email address.");
      }

      if (!VALID_ROLES.has(nextRole)) {
        throw new Meteor.Error(
          "invalid-role",
          "Role must be either 'student' or 'educator'."
        );
      }

      const normalizedEmail = targetEmail.trim().toLowerCase();
      const allowedDomains = parseAllowedDomains();
      if (!isAllowedEmail(normalizedEmail, allowedDomains)) {
        throw new Meteor.Error(
          "domain-not-allowed",
          `Target user must have a ${formatDomainsList(allowedDomains)} email address.`
        );
      }

      const targetUser = await Meteor.users.findOneAsync(
        {
          $or: [
            { "emails.address": normalizedEmail },
            { "services.google.email": normalizedEmail },
          ],
        },
        { fields: { _id: 1, role: 1 } }
      );

      if (!targetUser) {
        throw new Meteor.Error(
          "user-not-found",
          `No user found for ${normalizedEmail}. They must sign in with Google at least once first.`
        );
      }

      await Meteor.users.updateAsync(
        { _id: targetUser._id },
        { $set: { role: nextRole } }
      );

      return {
        email: normalizedEmail,
        role: nextRole,
      };
    },
  });
}
