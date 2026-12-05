/**
 * Client-side validation rules and payload serialization for PRATIGYA 2.0 registration.
 * Mirrors backend SQL validation constraints so users receive instant field-level feedback.
 */

export const PAYMENT_METHODS = ['cash', 'bank_qr'];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHAR_REGEX = /^[+\d\s()-]{7,32}$/;

/**
 * Creates a clean initial state object for the registration form.
 *
 * @param {'exhibition'|'hackathon'|'robotics'} [competition='exhibition']
 */
export function createInitialFormState(competition = 'exhibition') {
  return {
    competition,
    fullName: '',
    email: '',
    phone: '',
    institution: '',
    educationLevel: '',
    location: '',
    teamName: '',
    teamMembers: '',
    // Exhibition-specific fields
    theme: '',
    projectTitle: '',
    projectArea: '',
    projectSummary: '',
    demoUrl: '',
    // Idea-verse 2026-specific fields
    preferredTheme: '',
    problemStatement: '',
    techStack: '',
    // Robotics-specific fields
    roboticsTheme: '',
    robotName: '',
    roboticsCategory: '',
    robotSummary: '',
    // Payment & Consent
    paymentMethod: '',
    paymentReference: '',
    paymentScreenshotUrl: '',
    consent: false,
  };
}

/**
 * Validates a phone string: must match allowed phone characters and contain 7-15 digits.
 */
export function isValidPhoneNumber(phone) {
  const trimmed = phone.trim();
  if (!PHONE_CHAR_REGEX.test(trimmed)) return false;
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
}

/**
 * Validates an optional HTTP/HTTPS URL.
 */
export function isValidHttpUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validates the entire registration form state and returns a map of `{ fieldName: errorMessage }`.
 * An empty object `{}` indicates all validation checks passed.
 */
export function validateRegistrationForm(values) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Team leader full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address (e.g. example@gmail.com).';
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = 'Mobile number is required.';
  } else if (!isValidPhoneNumber(phone)) {
    errors.phone = 'Enter a valid mobile number with 7 to 15 digits (e.g. +977 98XXXXXXXX).';
  }

  const institution = values.institution.trim();
  if (!institution) {
    errors.institution = 'School or college name is required.';
  } else if (institution.length < 2) {
    errors.institution = 'Institution name must be at least 2 characters.';
  }

  if (!values.educationLevel) {
    errors.educationLevel = 'Please select your education level.';
  }

  const location = values.location.trim();
  if (!location) {
    errors.location = 'District or municipality is required.';
  } else if (location.length < 2) {
    errors.location = 'District or municipality must be at least 2 characters.';
  }

  const teamName = values.teamName.trim();
  if (!teamName) {
    errors.teamName = 'Team name is required.';
  } else if (teamName.length < 2) {
    errors.teamName = 'Team name must be at least 2 characters.';
  }

  if ((values.teamMembers || '').length > 2000) {
    errors.teamMembers = 'Team members list cannot exceed 2000 characters.';
  }

  // Competition-specific validation
  if (values.competition === 'exhibition') {
    if (!values.theme) {
      errors.theme = 'Please select an exhibition competition theme.';
    }
    if (!values.projectTitle.trim()) {
      errors.projectTitle = 'Project title is required.';
    }
    if (!values.projectArea) {
      errors.projectArea = 'Please select your project area.';
    }
    if (!values.projectSummary.trim()) {
      errors.projectSummary = 'Project summary is required.';
    }
    if (values.demoUrl.trim() && !isValidHttpUrl(values.demoUrl)) {
      errors.demoUrl = 'Demo link must be a valid http:// or https:// URL.';
    }
  } else if (values.competition === 'hackathon') {
    if (!values.preferredTheme) {
      errors.preferredTheme = 'Please select an Idea-verse 2026 theme.';
    }
    if (!values.problemStatement.trim()) {
      errors.problemStatement = 'Problem statement is required.';
    }
    if (!values.techStack.trim()) {
      errors.techStack = 'Please list your planned tools or technologies.';
    }
  } else if (values.competition === 'robotics') {
    if (!values.roboticsTheme) {
      errors.roboticsTheme = 'Please select a Robotics competition theme.';
    }
    if (!values.robotName.trim()) {
      errors.robotName = 'Bot or system name is required.';
    }
    if (!values.roboticsCategory) {
      errors.roboticsCategory = 'Please select your robotics category.';
    }
    if (!values.robotSummary.trim()) {
      errors.robotSummary = 'Robot specifications and design summary are required.';
    }
    if (values.demoUrl.trim() && !isValidHttpUrl(values.demoUrl)) {
      errors.demoUrl = 'Demo link must be a valid http:// or https:// URL.';
    }
  }

  if (!values.paymentMethod) {
    errors.paymentMethod = 'Please choose Cash / on-site or Bank QR.';
  } else if (!PAYMENT_METHODS.includes(values.paymentMethod)) {
    errors.paymentMethod = 'Invalid payment method selected.';
  }

  if (values.paymentMethod === 'bank_qr' && values.paymentScreenshotUrl?.trim()) {
    if (!isValidHttpUrl(values.paymentScreenshotUrl)) {
      errors.paymentScreenshotUrl = 'Payment screenshot URL must be valid.';
    }
  }

  if (!values.consent) {
    errors.consent = 'Please confirm organizer review consent before submitting.';
  }

  return errors;
}

/**
 * Formats validated form values into the JSON payload expected by `POST /api/registrations`.
 */
export function buildRegistrationPayload(values) {
  const isExhibition = values.competition === 'exhibition';
  const isHackathon = values.competition === 'hackathon';
  const isBankQrPayment = values.paymentMethod === 'bank_qr';

  const trackFields = isExhibition
    ? {
        theme: values.theme,
        projectTitle: values.projectTitle.trim(),
        projectArea: values.projectArea,
        projectSummary: values.projectSummary.trim(),
        demoUrl: values.demoUrl.trim(),
      }
    : isHackathon
      ? {
          preferredTheme: values.preferredTheme,
          problemStatement: values.problemStatement.trim(),
          techStack: values.techStack.trim(),
        }
      : {
          roboticsTheme: values.roboticsTheme,
          robotName: values.robotName.trim(),
          roboticsCategory: values.roboticsCategory,
          robotSummary: values.robotSummary.trim(),
          demoUrl: values.demoUrl.trim(),
        };

  return {
    competition: values.competition,
    fullName: values.fullName.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    institution: values.institution.trim(),
    educationLevel: values.educationLevel,
    location: values.location.trim(),
    teamName: values.teamName.trim(),
    teamMembers: values.teamMembers,
    ...trackFields,
    paymentMethod: values.paymentMethod,
    paymentReference: isBankQrPayment ? values.paymentReference.trim() : '',
    paymentScreenshotUrl: isBankQrPayment ? (values.paymentScreenshotUrl || '').trim() : '',
    consent: Boolean(values.consent),
  };
}
