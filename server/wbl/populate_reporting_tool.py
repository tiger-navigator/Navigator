#!/usr/bin/env python3
"""
Back-end populator for `WBL Pilot | Data Reporting Tool.xlsx`.

Upserts one or more Tiger Navigator WBL student records (JSON exported from
the web app or MongoDB `wblPlacements` collection) directly into Sheet1
(rows 9..80, columns A..BP) while preserving ALL existing Excel styles,
merged cells, dropdown validations, Sheet 2 Data Collection Framework, and
all 17 Excel Growth Score formulas (V, Y, AB, AE, AF, AJ, AM, AP, AS, AV,
AW, AZ, BC, BF, BI, BL, BM).

Zero external dependencies (Python 3 standard library only).

Usage:
  python3 populate_reporting_tool.py \
    --template "/path/to/WBL Pilot | Data Reporting Tool.xlsx" \
    --input "/path/to/student_record.json" \
    --output "/path/to/WBL Pilot | Data Reporting Tool (Updated).xlsx"
"""

import argparse
import json
import os
import tempfile
import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
ET.register_namespace("", MAIN_NS)

# Exact mapping of Student JSON -> Sheet1 column letters (A..BP)
SUPPORT_COLS = [
    ("people_to_go_to", "T", "U", "V"),
    ("ask_for_help", "W", "X", "Y"),
    ("meet_new_people", "Z", "AA", "AB"),
    ("strong_relationships", "AC", "AD", "AE"),
]

PROF_COLS = [
    ("critical_thinking", "AH", "AI", "AJ"),
    ("teamwork", "AK", "AL", "AM"),
    ("communication", "AN", "AO", "AP"),
    ("work_ethic", "AQ", "AR", "AS"),
    ("customer_service", "AT", "AU", "AV"),
]

TECH_COLS = [
    ("industry_vocab", "AX", "AY", "AZ"),
    ("tech_tools", "BA", "BB", "BC"),
    ("production_precision", "BD", "BE", "BF"),
    ("workplace_mgmt", "BG", "BH", "BI"),
    ("data_literacy", "BJ", "BK", "BL"),
]


def col_to_index(col_letters: str) -> int:
    idx = 0
    for ch in col_letters:
        idx = idx * 26 + (ord(ch.upper()) - ord("A") + 1)
    return idx


def split_ref(ref: str):
    letters = "".join(ch for ch in ref if ch.isalpha())
    digits = "".join(ch for ch in ref if ch.isdigit())
    return letters, int(digits)


def compute_weekly_hours(schedule: dict) -> float:
    total = 0.0
    for day_val in (schedule or {}).values():
        try:
            h = float(day_val.get("hours") or 0)
            if h > 0:
                total += h
        except (TypeError, ValueError):
            pass
    return round(total, 2)


def get_cell_text(cell, shared_strings):
    if cell is None:
        return ""
    t = cell.attrib.get("t")
    v = cell.find(f"{{{MAIN_NS}}}v")
    if v is not None and v.text is not None:
        if t == "s":
            return shared_strings[int(v.text)]
        return v.text
    is_el = cell.find(f"{{{MAIN_NS}}}is")
    if is_el is not None:
        return "".join(el.text or "" for el in is_el.iter(f"{{{MAIN_NS}}}t"))
    return ""


def set_cell_value(row_el, row_num: int, col: str, value, preserve_formula: bool = False):
    ref = f"{col}{row_num}"
    target = None
    for c in row_el.findall(f"{{{MAIN_NS}}}c"):
        if c.attrib.get("r") == ref:
            target = c
            break
    if target is None:
        target = ET.Element(f"{{{MAIN_NS}}}c", {"r": ref})
        # Insert in sorted column order so Excel opens cleanly
        target_idx = col_to_index(col)
        inserted = False
        for idx, existing in enumerate(list(row_el)):
            if existing.tag == f"{{{MAIN_NS}}}c":
                ex_col, _ = split_ref(existing.attrib.get("r", "A1"))
                if col_to_index(ex_col) > target_idx:
                    row_el.insert(idx, target)
                    inserted = True
                    break
        if not inserted:
            row_el.append(target)

    if preserve_formula:
        # Keep existing <f> element intact and only refresh cached <v>
        v = target.find(f"{{{MAIN_NS}}}v")
        if v is None:
            v = ET.SubElement(target, f"{{{MAIN_NS}}}v")
        v.text = "" if value is None else str(value)
        return

    # Remove old value/inline-string nodes (preserving cell style attribute `s`)
    for child in list(target):
        if child.tag in (f"{{{MAIN_NS}}}v", f"{{{MAIN_NS}}}is", f"{{{MAIN_NS}}}f"):
            target.remove(child)

    if value is None or value == "":
        target.attrib.pop("t", None)
        return

    if isinstance(value, (int, float)) and not isinstance(value, bool):
        target.attrib.pop("t", None)
        v = ET.SubElement(target, f"{{{MAIN_NS}}}v")
        v.text = str(int(value) if float(value).is_integer() else value)
    else:
        target.attrib["t"] = "inlineStr"
        is_el = ET.SubElement(target, f"{{{MAIN_NS}}}is")
        t_el = ET.SubElement(is_el, f"{{{MAIN_NS}}}t")
        t_el.text = str(value)


def normalize_record(rec: dict) -> dict:
    """Accept either full Tiger Navigator WBL state JSON or pre-built reporting payload."""
    if "fullState" in rec and isinstance(rec["fullState"], dict):
        return rec["fullState"]
    return rec


def upsert_students_into_xlsx(template_path: str, records: list, output_path: str):
    with zipfile.ZipFile(template_path, "r") as zin:
        shared_strings = []
        if "xl/sharedStrings.xml" in zin.namelist():
            ss_root = ET.fromstring(zin.read("xl/sharedStrings.xml"))
            for si in ss_root.findall(f"{{{MAIN_NS}}}si"):
                shared_strings.append(
                    "".join(t.text or "" for t in si.iter(f"{{{MAIN_NS}}}t"))
                )

        sheet_root = ET.fromstring(zin.read("xl/worksheets/sheet1.xml"))
        sheet_data = sheet_root.find(f"{{{MAIN_NS}}}sheetData")

        rows_by_num = {}
        for row_el in sheet_data.findall(f"{{{MAIN_NS}}}row"):
            rows_by_num[int(row_el.attrib["r"])] = row_el

        def get_or_create_row(rnum: int):
            if rnum in rows_by_num:
                return rows_by_num[rnum]
            row_el = ET.Element(f"{{{MAIN_NS}}}row", {"r": str(rnum)})
            sheet_data.append(row_el)
            rows_by_num[rnum] = row_el
            return row_el

        # Index existing student rows (Row 9..80) by State Student ID (Col C)
        existing_id_to_row = {}
        next_free_row = 9
        for rnum in range(9, 81):
            row_el = rows_by_num.get(rnum)
            if row_el is None:
                continue
            id_cell = next((c for c in row_el.findall(f"{{{MAIN_NS}}}c") if c.attrib.get("r") == f"C{rnum}"), None)
            fname_cell = next((c for c in row_el.findall(f"{{{MAIN_NS}}}c") if c.attrib.get("r") == f"A{rnum}"), None)
            sid = get_cell_text(id_cell, shared_strings).strip()
            fname = get_cell_text(fname_cell, shared_strings).strip()
            if sid:
                existing_id_to_row[sid] = rnum
            if sid or fname:
                next_free_row = max(next_free_row, rnum + 1)

        updated_rows = []

        for raw in records:
            st = normalize_record(raw)
            p = st.get("profile", {})
            sp = st.get("strPlan", {})
            assessments = st.get("assessments", {})
            reflections = st.get("reflections", {})

            # Populate Coordinator & District header cells (Rows 3-4)
            if p.get("coordinatorName"):
                set_cell_value(get_or_create_row(3), 3, "C", p["coordinatorName"])
            if p.get("coordinatorEmail"):
                set_cell_value(get_or_create_row(3), 3, "G", p["coordinatorEmail"])
            if p.get("district"):
                set_cell_value(get_or_create_row(4), 4, "C", p["district"])

            sid = str(p.get("stateStudentId") or "").strip()
            if sid and sid in existing_id_to_row:
                rnum = existing_id_to_row[sid]
            else:
                rnum = next_free_row
                next_free_row += 1
                if sid:
                    existing_id_to_row[sid] = rnum

            row_el = get_or_create_row(rnum)

            # Student, Employer & Placement Information (Cols A..S)
            weekly_hours = compute_weekly_hours(p.get("schedule"))
            paid = p.get("paidPosition", "No")
            wage = float(p.get("hourlyWage") or 0) if paid == "Yes" else 0

            set_cell_value(row_el, rnum, "A", p.get("firstName", ""))
            set_cell_value(row_el, rnum, "B", p.get("lastName", ""))
            set_cell_value(row_el, rnum, "C", sid)
            set_cell_value(row_el, rnum, "D", p.get("highSchool", ""))
            set_cell_value(row_el, rnum, "E", sp.get("acceleratedPathway", ""))
            set_cell_value(row_el, rnum, "F", p.get("companyName", ""))
            set_cell_value(row_el, rnum, "G", p.get("industrySector", ""))
            set_cell_value(row_el, rnum, "H", p.get("companyAddress", ""))
            set_cell_value(row_el, rnum, "I", p.get("companyCity", ""))
            set_cell_value(row_el, rnum, "J", p.get("companyZip", ""))
            set_cell_value(row_el, rnum, "K", p.get("wblType", ""))
            set_cell_value(row_el, rnum, "L", weekly_hours)
            set_cell_value(row_el, rnum, "M", p.get("startDate", ""))
            set_cell_value(row_el, rnum, "N", p.get("endDate", ""))
            set_cell_value(row_el, rnum, "O", paid)
            set_cell_value(row_el, rnum, "P", wage)
            set_cell_value(row_el, rnum, "Q", p.get("meetsChildLaborLaws", ""))
            set_cell_value(row_el, rnum, "R", sp.get("safetyTrainingCompleted", ""))
            set_cell_value(row_el, rnum, "S", p.get("mentorName", ""))

            # SUPPORT Growth Indicators (Cols T..AF)
            pre_supp = reflections.get("pre", {}).get("supportRatings", {})
            fin_supp = reflections.get("final", {}).get("supportRatings", {})
            supp_total = 0
            for key, pre_c, post_c, diff_c in SUPPORT_COLS:
                pre_v = pre_supp.get(key)
                post_v = fin_supp.get(key)
                set_cell_value(row_el, rnum, pre_c, pre_v)
                set_cell_value(row_el, rnum, post_c, post_v)
                diff = (post_v - pre_v) if (pre_v is not None and post_v is not None) else 0
                supp_total += diff
                set_cell_value(row_el, rnum, diff_c, diff, preserve_formula=True)
            set_cell_value(row_el, rnum, "AF", supp_total, preserve_formula=True)

            # TRAINING Alignment + Professional Skills (Cols AG..AW)
            set_cell_value(row_el, rnum, "AG", sp.get("trainingPlanAligned", ""))
            mid_prof = assessments.get("midpoint", {}).get("professional", {})
            fin_prof = assessments.get("final", {}).get("professional", {})
            prof_total = 0
            for key, pre_c, post_c, diff_c in PROF_COLS:
                pre_v = mid_prof.get(key)
                post_v = fin_prof.get(key)
                set_cell_value(row_el, rnum, pre_c, pre_v)
                set_cell_value(row_el, rnum, post_c, post_v)
                diff = (post_v - pre_v) if (pre_v is not None and post_v is not None) else 0
                prof_total += diff
                set_cell_value(row_el, rnum, diff_c, diff, preserve_formula=True)
            set_cell_value(row_el, rnum, "AW", prof_total, preserve_formula=True)

            # TRAINING Technical Skills (Cols AX..BM)
            mid_tech = assessments.get("midpoint", {}).get("technical", {})
            fin_tech = assessments.get("final", {}).get("technical", {})
            tech_total = 0
            for key, pre_c, post_c, diff_c in TECH_COLS:
                pre_v = mid_tech.get(key)
                post_v = fin_tech.get(key)
                set_cell_value(row_el, rnum, pre_c, pre_v)
                set_cell_value(row_el, rnum, post_c, post_v)
                diff = (post_v - pre_v) if (pre_v is not None and post_v is not None) else 0
                tech_total += diff
                set_cell_value(row_el, rnum, diff_c, diff, preserve_formula=True)
            set_cell_value(row_el, rnum, "BM", tech_total, preserve_formula=True)

            # RELEVANCE (Cols BN..BP)
            set_cell_value(row_el, rnum, "BN", sp.get("hsbpAligned", ""))
            set_cell_value(row_el, rnum, "BO", sp.get("acceleratedPathway", ""))
            set_cell_value(
                row_el,
                rnum,
                "BP",
                reflections.get("final", {}).get("supportedGoalProgression", ""),
            )

            updated_rows.append(
                {
                    "row": rnum,
                    "student": f"{p.get('firstName', '')} {p.get('lastName', '')}".strip(),
                    "stateStudentId": sid,
                    "supportGrowth": supp_total,
                    "profGrowth": prof_total,
                    "techGrowth": tech_total,
                }
            )

        new_sheet_xml = ET.tostring(sheet_root, encoding="utf-8", xml_declaration=True)

        out_dir = os.path.dirname(os.path.abspath(output_path))
        os.makedirs(out_dir, exist_ok=True)
        fd, tmp_path = tempfile.mkstemp(prefix=".wbl_tmp_", suffix=".xlsx", dir=out_dir)
        os.close(fd)
        try:
            with zipfile.ZipFile(tmp_path, "w", zipfile.ZIP_DEFLATED) as zout:
                for item in zin.infolist():
                    if item.filename == "xl/worksheets/sheet1.xml":
                        zout.writestr(item, new_sheet_xml)
                    else:
                        zout.writestr(item, zin.read(item.filename))
        except Exception:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            raise

    os.replace(tmp_path, output_path)
    return updated_rows


def main():
    parser = argparse.ArgumentParser(description="Populate WBL Pilot | Data Reporting Tool.xlsx from Tiger Navigator WBL JSON.")
    parser.add_argument("--template", required=True, help="Path to WBL Pilot | Data Reporting Tool.xlsx")
    parser.add_argument("--input", required=True, help="Path to student WBL JSON file (object or list of objects)")
    parser.add_argument("--output", required=True, help="Path to write updated .xlsx file")
    args = parser.parse_args()

    with open(args.input, "r", encoding="utf-8") as fh:
        payload = json.load(fh)
    records = payload if isinstance(payload, list) else [payload]

    result = upsert_students_into_xlsx(args.template, records, args.output)
    print(json.dumps({"syncedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"), "output": args.output, "rows": result}, indent=2))


if __name__ == "__main__":
    main()
