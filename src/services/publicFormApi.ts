const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? 'https://backend-eksk.onrender.com' : 'http://10.220.5.247:5000')
).replace(/\/+$/, '');

const REQUEST_TIMEOUT_MS = 45000;
const NETWORK_ERROR_MESSAGE =
  'Unable to reach our server right now. Please try again in a moment, or contact us directly at orgahomesupport@gmail.com / +91 73060 45755.';

let hasWokenBackend = false;

export interface SellerInterestPayload {
  name: string;
  phone: string;
  state: string;
  gstStatus: string;
  category: string;
}

export interface SupportInquiryPayload {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
}

export interface PublicFormResponse {
  success: true;
  referenceId: string;
}

export function wakeUpBackend(): void {
  if (typeof window === 'undefined' || hasWokenBackend) return;
  hasWokenBackend = true;
  fetch(`${API_BASE}/`, { method: 'GET' }).catch(() => {});
}

async function postPublicForm(endpoint: string, payload: unknown): Promise<PublicFormResponse> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch {
    throw new Error(NETWORK_ERROR_MESSAGE);
  } finally {
    window.clearTimeout(timer);
  }

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    referenceId?: string;
    message?: string;
  } | null;

  if (!response.ok) {
    const serverMessage =
      typeof data?.message === 'string' && data.message.trim()
        ? data.message.trim()
        : `Request failed (${response.status}). Please verify your details and try again.`;
    throw new Error(serverMessage);
  }

  if (!data?.referenceId || typeof data.referenceId !== 'string' || !data.referenceId.trim()) {
    throw new Error(NETWORK_ERROR_MESSAGE);
  }

  return {
    success: true,
    referenceId: data.referenceId.trim(),
  };
}

export function submitSellerInterest({
  name,
  phone,
  state,
  gstStatus,
  category,
}: SellerInterestPayload): Promise<PublicFormResponse> {
  return postPublicForm('/api/public/seller-interest', {
    name: name.trim(),
    phone: phone.trim(),
    state: state.trim(),
    gstStatus: gstStatus.trim(),
    category: category.trim(),
  });
}

export function submitSupportInquiry({
  name,
  email,
  phone,
  topic,
  message,
}: SupportInquiryPayload): Promise<PublicFormResponse> {
  return postPublicForm('/api/public/support-inquiry', {
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : '',
    topic: topic.trim(),
    message: message.trim(),
  });
}
