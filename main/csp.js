export const indexCsp = [
  "default-src 'none'",
  "script-src 'self'" +
    " https://cdn.jsdelivr.net/npm/motion@15.0.2/dist/motion.js" +
    " https://unpkg.com/vue@3.5.46/dist/vue.runtime.global.prod.js" +
    " https://unpkg.com/htm@3.1.1/dist/htm.js",
  "connect-src 'self'",
  "img-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'"
].join("; ");
