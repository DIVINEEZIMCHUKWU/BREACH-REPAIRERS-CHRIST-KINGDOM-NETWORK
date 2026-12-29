import type {
  ApiResponse,
  ContactSubmission,
  ProgrammeEnquirySubmission,
  RegistrationSubmission,
  TestimonyRecord,
  TestimonySubmission,
} from '../types/ministry';

/**
 * Cleanly separated API abstraction layer designed for future Truehost PHP/MySQL integration.
 * Set VITE_API_BASE_URL (e.g., https://brckn.org/api) in production environment variables
 * once the PHP endpoints are deployed.
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || '';

export const isLiveApiConfigured = Boolean(API_BASE_URL);

async function postJson<TRequest, TResponse>(
  endpoint: string,
  payload: TRequest
): Promise<ApiResponse<TResponse>> {
  if (!API_BASE_URL) {
    return {
      success: true,
      mode: 'preview',
      message:
        'Your entry has been validated in frontend preview mode. Live submission will be active once the PHP/MySQL backend API is connected.',
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const json = await response.json();
    if (!response.ok) {
      return {
        success: false,
        mode: 'live',
        message: json?.message || 'Unable to process your request at this time.',
        errors: json?.errors,
      };
    }

    return {
      success: true,
      mode: 'live',
      message: json?.message || 'Submitted successfully.',
      data: json?.data,
    };
  } catch {
    return {
      success: false,
      mode: 'live',
      message: 'A network error occurred while reaching the server. Please try again later.',
    };
  }
}

export const ministryApi = {
  submitContact: (payload: ContactSubmission) =>
    postJson<ContactSubmission, { referenceId?: string }>('/contact.php', payload),

  submitProgrammeEnquiry: (payload: ProgrammeEnquirySubmission) =>
    postJson<ProgrammeEnquirySubmission, { referenceId?: string }>(
      '/programme-enquiry.php',
      payload
    ),

  submitTestimony: (payload: TestimonySubmission) =>
    postJson<TestimonySubmission, { referenceId?: string }>('/testimonies.php', payload),

  registerEventInterest: (payload: {
    eventId: string;
    eventTitle: string;
    fullName: string;
    email: string;
    phone: string;
  }) => postJson('/event-registration.php', payload),

  submitMemberApplication: (payload: RegistrationSubmission) =>
    postJson<RegistrationSubmission, { applicationId?: string }>(
      '/membership-applications.php',
      payload
    ),

  /** Fetch verified published testimonies (returns empty array until PHP API supplies genuine records) */
  fetchTestimonies: async (): Promise<ApiResponse<TestimonyRecord[]>> => {
    if (!API_BASE_URL) {
      return {
        success: true,
        mode: 'preview',
        message: 'Awaiting published testimonies from the official ministry database.',
        data: [],
      };
    }

    try {
      const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/testimonies.php`, {
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error('Failed to load testimonies');
      }
      const json = await response.json();
      return {
        success: true,
        mode: 'live',
        message: 'Loaded testimonies.',
        data: Array.isArray(json?.data) ? json.data : [],
      };
    } catch {
      return {
        success: false,
        mode: 'live',
        message: 'Could not retrieve testimonies at this moment.',
        data: [],
      };
    }
  },
};
