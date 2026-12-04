import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTimeRemaining,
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

describe('Countdown utilities', () => {
  it('resolves fixed ISO target timestamp without resetting to 60 days on reload', () => {
    const resolved = resolveCountdownTarget();
    assert.equal(resolved.targetIso, DEFAULT_TARGET_DATE);
    assert.equal(resolved.targetMs, Date.parse(DEFAULT_TARGET_DATE));
  });

  it('computes exact days, hours, minutes, and seconds for a Feb 1, 2027 interval', () => {
    const targetMs = Date.parse('2027-02-01T09:00:00+05:45');
    const nowMs = targetMs - (59 * 86400 + 23 * 3600 + 59 * 60 + 45) * 1000;
    const remaining = calculateTimeRemaining(targetMs, nowMs);

    assert.equal(remaining.days, 59);
    assert.equal(remaining.hours, 23);
    assert.equal(remaining.minutes, 59);
    assert.equal(remaining.seconds, 45);
    assert.equal(remaining.isExpired, false);
  });

  it('clamps to zero and marks expired once target timestamp passes', () => {
    const targetMs = Date.parse('2027-02-01T09:00:00+05:45');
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
      techStack: 'React, Node.js, MongoDB',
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
      paymentMethod: 'mobile_wallet',
      paymentReference: 'ESW-44210',
    };

    assert.deepEqual(validateRegistrationForm(validRobotics), {});
    const payload = buildRegistrationPayload(validRobotics);
    assert.equal(payload.competition, 'robotics');
    assert.equal(payload.robotName, 'Pulse-X Autonomous');
    assert.equal(payload.paymentReference, 'ESW-44210');
    assert.equal(payload.projectTitle, undefined);
    assert.equal(payload.preferredTheme, undefined);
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
