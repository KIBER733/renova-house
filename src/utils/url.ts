/** Внутрішній шлях з урахуванням base з astro.config: '/privacy' → '/renova-house/privacy' */
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
