import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTimeRemaining,
  DEFAULT_TARGET_BS_LABEL,
  DEFAULT_TARGET_DATE,
  resolveCountdownTarget,
} from '../src/utils/countdownConfig.js';
import {
  buildRegistrationPayload,
  createInitialFormState,
  validateRegistrationForm,
} from '../src/utils/validation.js';
import {
  getStoredTheme,
  resolveEffectiveTheme,
  THEME_MODES,
} from '../src/utils/theme.js';
import {
  buildApiHttpError,
  normalizeApiBaseUrl,
} from '../src/utils/apiBase.js';
import {
  buildCsvString,
  buildExcelWorkbookXml,
  buildTeamMailtoHref,
  getExcelColumnLetter,
} from '../src/utils/excelExport.js';

describe('Countdown utilities', () => {
  it('resolves fixed Magh 16, 2083 B.S. (10 AM NPT) target timestamp without resetting on reload', () => {
    const resolved = resolveCountdownTarget();
    assert.equal(resolved.targetIso, DEFAULT_TARGET_DATE);
    assert.equal(resolved.targetIso, '2027-01-30T10:00:00+05:45');
    assert.equal(resolved.targetMs, Date.parse(DEFAULT_TARGET_DATE));
    assert.equal(resolved.formattedTarget, DEFAULT_TARGET_BS_LABEL);
  });

  it('computes exact days, hours, minutes, and seconds for a Magh 16 (10:00 AM NPT) interval', () => {
    const targetMs = Date.parse('2027-01-30T10:00:00+05:45');
    const nowMs = targetMs - (55 * 86400 + 23 * 3600 + 59 * 60 + 45) * 1000;
    const remaining = calculateTimeRemaining(targetMs, nowMs);

    assert.equal(remaining.days, 55);
    assert.equal(remaining.hours, 23);
    assert.equal(remaining.minutes, 59);
    assert.equal(remaining.seconds, 45);
    assert.equal(remaining.isExpired, false);
  });

  it('clamps to zero and marks expired once target timestamp passes', () => {
    const targetMs = Date.parse('2027-01-30T10:00:00+05:45');
    const remaining = calculateTimeRemaining(targetMs, targetMs + 5000);

    assert.equal(remaining.days, 0);
    assert.equal(remaining.hours, 0);
    assert.equal(remaining.minutes, 0);
    assert.equal(remaining.seconds, 0);
    assert.equal(remaining.isExpired, true);
  });
});

describe('Registration form validation & payload builder', () => {
  it('flags missing required fields, invalid email, bad phone, and bad demo URL', () => {
    const invalid = {
      ...createInitialFormState('exhibition'),
      email: 'invalid-email',
      phone: '123',
      demoUrl: 'not-a-url',
    };

    const errors = validateRegistrationForm(invalid);
    assert.ok(errors.fullName);
    assert.ok(errors.email);
    assert.ok(errors.phone);
    assert.ok(errors.institution);
    assert.ok(errors.theme);
    assert.ok(errors.projectTitle);
    assert.ok(errors.demoUrl);
    assert.ok(errors.consent);
  });

  it('passes validation for complete Idea-verse 2026 entry and strips exhibition fields', () => {
    const validIdeathon = {
      ...createInitialFormState('hackathon'),
      fullName: 'Prakriti Joshi',
      email: 'Prakriti@Example.EDU.np',
      phone: '+977 986-853-4261',
      institution: 'Far Western University',
      educationLevel: 'undergraduate',
      location: 'Mahendranagar',
      teamName: 'Tech Trailblazers',
      teamMembers: 'Dipak Saud\nNisha Bohara',
      preferredTheme: 'theme1',
      problemStatement: 'Campus attendance and lab inventory tracking.',
      techStack: 'React, Node.js, SQLite',
      paymentMethod: 'cash',
      paymentReference: 'SHOULD-BE-OMITTED',
      consent: true,
    };

    const errors = validateRegistrationForm(validIdeathon);
    assert.deepEqual(errors, {});

    const payload = buildRegistrationPayload(validIdeathon);
    assert.equal(payload.email, 'prakriti@example.edu.np');
    assert.equal(payload.paymentReference, '');
    assert.equal(payload.theme, undefined);
    assert.equal(payload.roboticsTheme, undefined);
  });

  it('validates Robotics entries and builds clean robotics payload', () => {
    const invalidRobotics = {
      ...createInitialFormState('robotics'),
      fullName: 'Kiran Dhami',
      email: 'kiran@fwu.edu.np',
      phone: '+977 9848700111',
      institution: 'FWU School of Engineering',
      educationLevel: 'undergraduate',
      location: 'Mahendranagar',
      teamName: 'Mecha Knights',
      consent: true,
    };

    const invalidErrors = validateRegistrationForm(invalidRobotics);
    assert.ok(invalidErrors.roboticsTheme);
    assert.ok(invalidErrors.robotName);
    assert.ok(invalidErrors.roboticsCategory);
    assert.ok(invalidErrors.robotSummary);

    const validRobotics = {
      ...invalidRobotics,
      roboticsTheme: 'theme1',
      robotName: 'Pulse-X Autonomous',
      roboticsCategory: 'autonomous',
      robotSummary: '8-channel IR PID line follower with STM32F4 controller.',
      demoUrl: 'https://example.com/bot-run',
      paymentMethod: 'bank_qr',
      paymentReference: 'QR-44210',
      paymentScreenshotUrl: 'https://ik.imagekit.io/demo/robotics-proof.jpg',
    };

    assert.deepEqual(validateRegistrationForm(validRobotics), {});
    const payload = buildRegistrationPayload(validRobotics);
    assert.equal(payload.competition, 'robotics');
    assert.equal(payload.robotName, 'Pulse-X Autonomous');
    assert.equal(payload.paymentMethod, 'bank_qr');
    assert.equal(payload.paymentReference, 'QR-44210');
    assert.equal(payload.paymentScreenshotUrl, 'https://ik.imagekit.io/demo/robotics-proof.jpg');
    assert.equal(payload.projectTitle, undefined);
    assert.equal(payload.preferredTheme, undefined);

    const cashStripped = buildRegistrationPayload({
      ...validRobotics,
      paymentMethod: 'cash',
    });
    assert.equal(cashStripped.paymentReference, '');
    assert.equal(cashStripped.paymentScreenshotUrl, '');

    const legacyPaymentErrors = validateRegistrationForm({
      ...validRobotics,
      paymentMethod: 'mobile_wallet',
    });
    assert.ok(legacyPaymentErrors.paymentMethod);
  });
});

describe('Theme utilities', () => {
  it('exposes light, dark, and system theme modes with safe default', () => {
    assert.deepEqual(THEME_MODES, ['light', 'dark', 'system']);
    assert.equal(getStoredTheme(), 'system');
  });

  it('resolves explicit light/dark and falls back to OS preference for system', () => {
    assert.equal(resolveEffectiveTheme('light', 'dark'), 'light');
    assert.equal(resolveEffectiveTheme('dark', 'light'), 'dark');
    assert.equal(resolveEffectiveTheme('system', 'dark'), 'dark');
    assert.equal(resolveEffectiveTheme('system', 'light'), 'light');
  });
});

describe('Admin Excel export & mailto utilities', () => {
  const sampleRecords = [
    {
      id: 1,
      registrationCode: 'PRT-EXH-112233',
      competition: 'exhibition',
      status: 'approved',
      fullName: 'Aarav Bist',
      email: 'aarav@fwu.edu.np',
      phone: '+977 9848012345',
      institution: 'School of Engineering, FWU',
      educationLevel: 'undergraduate',
      location: 'Mahendranagar',
      teamName: '=HACK_FORMULA',
      teamMembers: ['Sita Joshi', 'Ramesh Thapa'],
      theme: 'theme1',
      projectTitle: 'Smart Hydro Microgrid',
      projectArea: 'iot',
      projectSummary: 'Microgrid load balancer.',
      paymentMethod: 'bank_qr',
      paymentReference: 'QR-9910',
      paymentScreenshotUrl: 'https://ik.imagekit.io/pratigya/payment-receipt-1.png',
      consent: true,
      createdAt: '2026-12-05T03:00:00.000Z',
      updatedAt: '2026-12-05T03:10:00.000Z',
    },
  ];

  it('converts column indexes to Excel letters (A..AD)', () => {
    assert.equal(getExcelColumnLetter(0), 'A');
    assert.equal(getExcelColumnLetter(25), 'Z');
    assert.equal(getExcelColumnLetter(26), 'AA');
    assert.equal(getExcelColumnLetter(28), 'AC');
    assert.equal(getExcelColumnLetter(29), 'AD');
  });

  it('neutralizes formula prefixes in CSV output and generates valid SpreadsheetML XML', () => {
    const csv = buildCsvString(sampleRecords);
    assert.ok(csv.startsWith('\uFEFFID,Registration Code,'));
    assert.ok(csv.includes("'=HACK_FORMULA"));
    assert.ok(csv.includes('Payment Screenshot URL'));
    assert.ok(csv.includes('https://ik.imagekit.io/pratigya/payment-receipt-1.png'));

    const xml = buildExcelWorkbookXml(sampleRecords);
    assert.ok(xml.includes('<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"'));
    assert.ok(xml.includes('<Data ss:Type="String">PRT-EXH-112233</Data>'));
    assert.ok(xml.includes('https://ik.imagekit.io/pratigya/payment-receipt-1.png'));
    assert.ok(xml.includes('<Data ss:Type="Number">1</Data>'));
  });

  it('builds a pre-filled mailto URI targeting the team leader email', () => {
    const mailto = buildTeamMailtoHref(sampleRecords[0]);
    assert.ok(mailto.startsWith('mailto:aarav@fwu.edu.np?subject='));
    assert.ok(mailto.includes('PRT-EXH-112233'));
    assert.ok(mailto.includes('Approved'));
  });
});

describe('API base normalization & 405 diagnostics', () => {
  it('normalizes VITE_API_BASE_URL values and explains HTTP 405 static route errors cleanly', () => {
    assert.equal(normalizeApiBaseUrl(''), '');
    assert.equal(normalizeApiBaseUrl('https://pratigya-api.onrender.com/'), 'https://pratigya-api.onrender.com');
    assert.equal(normalizeApiBaseUrl('pratigya-api.onrender.com/'), 'https://pratigya-api.onrender.com');
    assert.equal(normalizeApiBaseUrl('localhost:5001/'), 'http://localhost:5001');

    const err405 = buildApiHttpError({
      response: { status: 405 },
      data: null,
      fallbackPrefix: 'Authentication failed',
    });
    assert.equal(err405.status, 405);
    assert.match(err405.message, /VITE_API_BASE_URL/i);
    assert.match(err405.message, /Vercel/i);
  });
});
