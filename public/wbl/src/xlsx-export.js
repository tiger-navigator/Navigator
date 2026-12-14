/**
 * Zero-dependency browser OOXML (.xlsx) generator for the
 * FutureReadyTN SY 2026–2027 WBL Pilot | Data Reporting Tool.
 *
 * Produces a native Excel workbook with:
 * - Row 3: Coordinator Name (C3) and Coordinator Email (G3)
 * - Row 4: Pilot District (C4)
 * - Row 7: TDOE STR Pillar Group Banners
 * - Row 8: Exact 68 column headers (A..BP)
 * - Row 9+: One row per student with live Excel Growth Score formulas
 *           (V, Y, AB, AE, AF, AJ, AM, AP, AS, AV, AW, AZ, BC, BF, BI, BL, BM)
 *           and cached values so both Excel and Google Sheets render immediately.
 */

import { REPORTING_TOOL_COLUMNS, buildReportingToolRow } from './schema.js';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeZipStore(entries) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  entries.forEach(({ name, content }) => {
    const nameBytes = enc.encode(name);
    const dataBytes = typeof content === 'string' ? enc.encode(content) : content;
    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true); // STORE
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x5921, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5921, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLen = offset + centralSize + 22;
  const out = new Uint8Array(totalLen);
  let pos = 0;
  [...localParts, ...centralParts, eocd].forEach((chunk) => {
    out.set(chunk, pos);
    pos += chunk.length;
  });
  return out;
}

function xmlEsc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function strCell(ref, text, styleId = 0) {
  return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t>${xmlEsc(text)}</t></is></c>`;
}

function numCell(ref, value, styleId = 0) {
  if (value === '' || value === null || value === undefined || Number.isNaN(Number(value))) {
    return `<c r="${ref}" s="${styleId}"/>`;
  }
  return `<c r="${ref}" s="${styleId}"><v>${Number(value)}</v></c>`;
}

function formulaCell(ref, formula, cachedValue, styleId = 6) {
  const vTag = cachedValue !== '' && cachedValue !== null && cachedValue !== undefined && !Number.isNaN(Number(cachedValue))
    ? `<v>${Number(cachedValue)}</v>`
    : '';
  return `<c r="${ref}" s="${styleId}"><f>${xmlEsc(formula)}</f>${vTag}</c>`;
}

export function buildReportingToolXlsxBlob(records) {
  const list = Array.isArray(records) && records.length > 0 ? records : [];
  const firstProfile = list[0]?.profile || {};
  const coordName = firstProfile.coordinatorName || 'Lauren Beaupre';
  const coordEmail = firstProfile.coordinatorEmail || 'lauren.beaupre@k12.memphis.edu';
  const district = firstProfile.district || 'University Schools of Memphis';

  const groupStyle = { placement: 2, support: 3, prof: 4, tech: 4, relevance: 5 };
  const rowsXml = [];

  rowsXml.push(`<row r="1" ht="26" customHeight="1">${strCell('A1', 'FutureReadyTN SY 2026-2027 WBL District Pilot — Data Reporting Tool (Populated via Tiger Navigator)', 1)}</row>`);
  rowsXml.push(`<row r="3" ht="20" customHeight="1">${strCell('A3', 'WBL Coordinator Name:', 7)}${strCell('C3', coordName, 0)}${strCell('E3', 'Coordinator Email:', 7)}${strCell('G3', coordEmail, 0)}</row>`);
  rowsXml.push(`<row r="4" ht="20" customHeight="1">${strCell('A4', 'Pilot District:', 7)}${strCell('C4', district, 0)}</row>`);

  rowsXml.push(
    `<row r="7" ht="22" customHeight="1">` +
      strCell('A7', 'PLACEMENT DETAILS (A–S)', 2) +
      strCell('T7', 'SUPPORT: SOCIAL CAPITAL (1–5 · T–AF)', 3) +
      strCell('AG7', 'TRAINING: PROFESSIONAL SKILLS (1–3 · AG–AW)', 4) +
      strCell('AX7', 'TRAINING: TECHNICAL SKILLS (1–3 · AX–BM)', 4) +
      strCell('BN7', 'RELEVANCE (BN–BP)', 5) +
    `</row>`
  );

  rowsXml.push(
    `<row r="8" ht="32" customHeight="1">` +
      REPORTING_TOOL_COLUMNS.map((c) => strCell(`${c.col}8`, c.key, groupStyle[c.group] || 2)).join('') +
    `</row>`
  );

  list.forEach((rec, idx) => {
    const rnum = 9 + idx;
    const flat = buildReportingToolRow(rec);
    const cells = REPORTING_TOOL_COLUMNS.map((c) => {
      const ref = `${c.col}${rnum}`;
      const val = flat[c.key];
      if (c.formula) {
        return formulaCell(ref, c.formula(rnum), val, c.total ? 8 : 6);
      }
      if (c.numeric) {
        return numCell(ref, val, 0);
      }
      return strCell(ref, val ?? '', 0);
    }).join('');
    rowsXml.push(`<row r="${rnum}" ht="20" customHeight="1">${cells}</row>`);
  });

  const sheetXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="8" topLeftCell="A9" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<sheetFormatPr defaultColWidth="16" defaultRowHeight="19"/>` +
    `<sheetData>${rowsXml.join('')}</sheetData>` +
    `<mergeCells count="8">` +
      `<mergeCell ref="A1:S1"/><mergeCell ref="A3:B3"/><mergeCell ref="E3:F3"/><mergeCell ref="A4:B4"/>` +
      `<mergeCell ref="A7:S7"/><mergeCell ref="T7:AF7"/><mergeCell ref="AG7:AW7"/><mergeCell ref="AX7:BM7"/>` +
    `</mergeCells>` +
    `</worksheet>`;

  const stylesXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<fonts count="4">` +
      `<font><sz val="10"/><name val="Calibri"/></font>` +
      `<font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>` +
      `<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>` +
      `<font><b/><sz val="10"/><color rgb="FF001F5B"/><name val="Calibri"/></font>` +
    `</fonts>` +
    `<fills count="8">` +
      `<fill><patternFill patternType="none"/></fill>` +
      `<fill><patternFill patternType="gray125"/></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FF001F5B"/></patternFill></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FF003087"/></patternFill></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FF0E7490"/></patternFill></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FF15803D"/></patternFill></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/></patternFill></fill>` +
      `<fill><patternFill patternType="solid"><fgColor rgb="FFE0ECFF"/></patternFill></fill>` +
    `</fills>` +
    `<borders count="2">` +
      `<border><left/><right/><top/><bottom/><diagonal/></border>` +
      `<border><left style="thin"><color rgb="FFCBD5E1"/></left><right style="thin"><color rgb="FFCBD5E1"/></right><top style="thin"><color rgb="FFCBD5E1"/></top><bottom style="thin"><color rgb="FFCBD5E1"/></bottom></border>` +
    `</borders>` +
    `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
    `<cellXfs count="9">` +
      `<xf numFmtId="0" fontId="0" fillId="0" borderId="1" applyBorder="1"/>` +
      `<xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1"/>` +
      `<xf numFmtId="0" fontId="2" fillId="3" borderId="1" applyFont="1" applyFill="1"><alignment wrapText="1" vertical="center"/></xf>` +
      `<xf numFmtId="0" fontId="2" fillId="4" borderId="1" applyFont="1" applyFill="1"><alignment wrapText="1" vertical="center"/></xf>` +
      `<xf numFmtId="0" fontId="2" fillId="2" borderId="1" applyFont="1" applyFill="1"><alignment wrapText="1" vertical="center"/></xf>` +
      `<xf numFmtId="0" fontId="2" fillId="5" borderId="1" applyFont="1" applyFill="1"><alignment wrapText="1" vertical="center"/></xf>` +
      `<xf numFmtId="0" fontId="3" fillId="6" borderId="1" applyFont="1" applyFill="1"/>` +
      `<xf numFmtId="0" fontId="3" fillId="7" borderId="1" applyFont="1" applyFill="1"/>` +
      `<xf numFmtId="0" fontId="3" fillId="6" borderId="1" applyFont="1" applyFill="1"/>` +
    `</cellXfs>` +
    `</styleSheet>`;

  const workbookXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
    `<sheets><sheet name="Data Reporting Tool" sheetId="1" r:id="rId1"/></sheets>` +
    `</workbook>`;

  const wbRelsXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
      `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
    `</Relationships>`;

  const rootRelsXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
    `</Relationships>`;

  const contentTypesXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
      `<Default Extension="xml" ContentType="application/xml"/>` +
      `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
      `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
      `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
    `</Types>`;

  const zipBytes = makeZipStore([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: rootRelsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: wbRelsXml },
    { name: 'xl/styles.xml', content: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', content: sheetXml }
  ]);

  return new Blob([zipBytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
}
