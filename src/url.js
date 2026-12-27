export const url = (p = '') => p.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + p : p;
