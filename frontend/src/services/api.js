const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

// مسیرهای زیر صرفا قرارداد پیشنهادی اولیه هستند؛ چون در ZIP ارسالی هنوز Routeهای Express وجود ندارند،
// همکار Backend باید مسیرها و شکل پاسخ ها را تایید کند.
export const API_ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register',
  me: '/auth/me',
  tickets: '/tickets',
  ticketById: (id) => `/tickets/${id}`,
  ticketAdditionalInfo: (id) => `/tickets/${id}/additional-info`,
};

let accessToken = null;
export const setAccessToken = (token) => { accessToken = token || null; };

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) throw new Error('آدرس API تنظیم نشده است. فایل .env را بررسی کنید.');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) {
    const message = typeof payload === 'object' && payload?.message
      ? payload.message
      : `درخواست با خطای ${response.status} مواجه شد.`;
    throw new Error(message);
  }
  return payload;
}

export const authService = {
  async login(values) {
    const result = await apiRequest(API_ENDPOINTS.login, {
      method: 'POST', body: JSON.stringify(values),
    });
    const data = result?.data ?? result;
    return { user: data?.user, token: data?.token ?? data?.accessToken ?? null };
  },
  async register(values) {
    const result = await apiRequest(API_ENDPOINTS.register, {
      method: 'POST', body: JSON.stringify(values),
    });
    const data = result?.data ?? result;
    return { user: data?.user, token: data?.token ?? data?.accessToken ?? null };
  },
};

export const ticketService = {
  async list() {
    const result = await apiRequest(API_ENDPOINTS.tickets);
    return result?.data ?? result;
  },
  async get(id) {
    const result = await apiRequest(API_ENDPOINTS.ticketById(id));
    return result?.data ?? result;
  },
  async create(values) {
    const result = await apiRequest(API_ENDPOINTS.tickets, {
      method: 'POST', body: JSON.stringify(values),
    });
    return result?.data ?? result;
  },
  async submitAdditionalInfo(id, message) {
    const result = await apiRequest(API_ENDPOINTS.ticketAdditionalInfo(id), {
      method: 'POST', body: JSON.stringify({ message }),
    });
    return result?.data ?? result;
  },
};
