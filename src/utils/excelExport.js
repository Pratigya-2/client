/**
 * Spreadsheet columns, CSV/Excel (.xls) export generators, and `mailto:` email composer
 * for the PRATIGYA 2.0 Admin Registration Management Panel.
 */

import { COMPETITION_LABELS } from '../data/festData.js';

export const STATUS_LABELS = {
  pending_review: 'Pending Review',
  approved: 'Approved',
  rejected: 'Declined',
};

/**
 * Full 30-column tabular specification matching the backend SQLite table & CSV export.
 */
export const REGISTRATION_TABLE_COLUMNS = [
  { key: 'id', label: 'ID', getValue: (r) => r.id },
  { key: 'registrationCode', label: 'Registration Code', getValue: (r) => r.registrationCode },
  {
    key: 'competition',
    label: 'Competition',
    getValue: (r) => COMPETITION_LABELS[r.competition] || r.competition,
  },
  {
    key: 'status',
    label: 'Status',
    getValue: (r) => STATUS_LABELS[r.status] || r.status,
  },
  { key: 'fullName', label: 'Full Name', getValue: (r) => r.fullName },
  { key: 'email', label: 'Email', getValue: (r) => r.email },
  { key: 'phone', label: 'Phone', getValue: (r) => r.phone },
  { key: 'institution', label: 'Institution', getValue: (r) => r.institution },
  { key: 'educationLevel', label: 'Education Level', getValue: (r) => r.educationLevel },
  { key: 'location', label: 'Location', getValue: (r) => r.location },
  { key: 'teamName', label: 'Team Name', getValue: (r) => r.teamName },
  {
    key: 'teamMembers',
    label: 'Team Members',
    getValue: (r) => (Array.isArray(r.teamMembers) ? r.teamMembers.join(', ') : r.teamMembers || ''),
  },
  { key: 'theme', label: 'Exhibition Theme', getValue: (r) => r.theme },
  { key: 'projectTitle', label: 'Project Title', getValue: (r) => r.projectTitle },
  { key: 'projectArea', label: 'Project Area', getValue: (r) => r.projectArea },
  { key: 'projectSummary', label: 'Project Summary', getValue: (r) => r.projectSummary },
  { key: 'demoUrl', label: 'Demo URL', getValue: (r) => r.demoUrl },
  { key: 'preferredTheme', label: 'Ideathon Theme', getValue: (r) => r.preferredTheme },
  { key: 'problemStatement', label: 'Problem Statement', getValue: (r) => r.problemStatement },
  { key: 'techStack', label: 'Tech Stack', getValue: (r) => r.techStack },
  { key: 'roboticsTheme', label: 'Robotics Theme', getValue: (r) => r.roboticsTheme },
  { key: 'robotName', label: 'Robot Name', getValue: (r) => r.robotName },
  { key: 'roboticsCategory', label: 'Robotics Category', getValue: (r) => r.roboticsCategory },
  { key: 'robotSummary', label: 'Robot Summary', getValue: (r) => r.robotSummary },
  {
    key: 'paymentMethod',
    label: 'Payment Method',
    getValue: (r) => (r.paymentMethod === 'bank_qr' ? 'Bank QR' : r.paymentMethod === 'cash' ? 'Cash / on-site' : r.paymentMethod),
  },
  { key: 'paymentReference', label: 'Payment Reference', getValue: (r) => r.paymentReference },
  {
    key: 'paymentScreenshotUrl',
    label: 'Payment Screenshot URL',
    getValue: (r) => r.paymentScreenshotUrl,
  },
  { key: 'consent', label: 'Consent', getValue: (r) => (r.consent ? 'Yes' : 'No') },
  { key: 'createdAt', label: 'Created At', getValue: (r) => r.createdAt },
  { key: 'updatedAt', label: 'Updated At', getValue: (r) => r.updatedAt },
];

/**
 * Converts a zero-based column index into an Excel spreadsheet column letter (A, B, ..., AA, AD).
 */
export function getExcelColumnLetter(index) {
  let col = '';
  let n = index;
  while (n >= 0) {
    col = String.fromCharCode((n % 26) + 65) + col;
    n = Math.floor(n / 26) - 1;
  }
  return col;
}

/**
 * Escapes an individual cell for formula-safe RFC-4180 CSV output.
 */
export function escapeCsvCell(value) {
  if (value === undefined || value === null) return '';
  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/**
 * Builds an Excel-compatible UTF-8 BOM CSV string from registration records.
 */
export function buildCsvString(records) {
  const header = REGISTRATION_TABLE_COLUMNS.map((col) => escapeCsvCell(col.label)).join(',');
  const rows = records.map((record) =>
    REGISTRATION_TABLE_COLUMNS.map((col) => escapeCsvCell(col.getValue(record))).join(',')
  );
  return `\uFEFF${[header, ...rows].join('\r\n')}\r\n`;
}

function escapeXml(value) {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates an authentic SpreadsheetML (.xls) XML workbook so Microsoft Excel,
 * LibreOffice Calc, and Google Sheets open all 30 columns with styled headers
 * and text-safe phone/code cells.
 */
export function buildExcelWorkbookXml(records) {
  const headerCells = REGISTRATION_TABLE_COLUMNS.map(
    (col) =>
      `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(col.label)}</Data></Cell>`
  ).join('');

  const dataRows = records
    .map((record) => {
      const cells = REGISTRATION_TABLE_COLUMNS.map((col) => {
        const raw = col.getValue(record);
        const text = raw === undefined || raw === null ? '' : String(raw);
        const isNumericId = col.key === 'id' && /^\d+$/.test(text);
        const dataType = isNumericId ? 'Number' : 'String';
        return `<Cell><Data ss:Type="${dataType}">${escapeXml(text)}</Data></Cell>`;
      }).join('');
      return `<Row>${cells}</Row>`;
    })
    .join('');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?mso-application progid="Excel.Sheet"?>',
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"',
    ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">',
    ' <Styles>',
    '  <Style ss:ID="Default" ss:Name="Normal">',
    '   <Alignment ss:Vertical="Center"/>',
    '   <Font ss:FontName="Calibri" ss:Size="11"/>',
    '  </Style>',
    '  <Style ss:ID="Header">',
    '   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>',
    '   <Interior ss:Color="#174E91" ss:Pattern="Solid"/>',
    '  </Style>',
    ' </Styles>',
    ' <Worksheet ss:Name="Registrations">',
    '  <Table>',
    `   <Row>${headerCells}</Row>`,
    `   ${dataRows}`,
    '  </Table>',
    ' </Worksheet>',
    '</Workbook>',
  ].join('\n');
}

function triggerBrowserDownload(content, mimeType, filename) {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.URL.revokeObjectURL(url);
}

/**
 * Triggers a browser download of the given registrations as an Excel (.xls) workbook.
 */
export function downloadExcelWorkbook(records, filename = 'pratigya-registrations.xls') {
  const xml = buildExcelWorkbookXml(records);
  triggerBrowserDownload(xml, 'application/vnd.ms-excel;charset=utf-8;', filename);
}

/**
 * Triggers a browser download of the given registrations as a UTF-8 CSV file.
 */
export function downloadCsvFile(records, filename = 'pratigya-registrations.csv') {
  const csv = buildCsvString(records);
  triggerBrowserDownload(csv, 'text/csv;charset=utf-8;', filename);
}

/**
 * Builds a `mailto:` URI targeting the team's registered email address with
 * pre-populated subject and status-aware body text for the user's mail app.
 */
export function buildTeamMailtoHref(registration) {
  const recipient = (registration?.email || '').trim();
  const trackLabel =
    COMPETITION_LABELS[registration?.competition] || registration?.competition || 'PRATIGYA 2.0';
  const statusText = STATUS_LABELS[registration?.status] || 'Pending Review';

  const statusGuidance =
    registration?.status === 'approved'
      ? 'Congratulations! Your team registration has been approved by the PRATIGYA 2.0 Organizing Committee.'
      : registration?.status === 'rejected'
        ? 'Thank you for submitting your registration. Unfortunately, your submission could not be approved in this review round.'
        : 'Your registration has been received and is currently under review by the PRATIGYA 2.0 Organizing Committee.';

  const subject = `PRATIGYA 2.0 Update — ${registration?.teamName || 'Team'} (${registration?.registrationCode || ''})`;
  const body = [
    `Dear ${registration?.fullName || 'Team Leader'} (Team ${registration?.teamName || ''}),`,
    '',
    statusGuidance,
    '',
    `Registration Code: ${registration?.registrationCode || ''}`,
    `Competition Track: ${trackLabel}`,
    `Institution: ${registration?.institution || ''}`,
    `Current Status: ${statusText}`,
    '',
    'Best regards,',
    'Organizing Committee — प्रतिज्ञा 2.0 (PRATIGYA 2.0)',
    'Society of Engineering Students (SOES)',
    'School of Engineering, Far Western University, Nepal',
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
