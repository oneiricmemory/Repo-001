import helmet from "helmet";
export const indexCsp = helmet.contentSecurityPolicy({
  useDefaults: false,
  directives: {
    defaultSrc: ["'none'"],
    scriptSrc: [
      "'self'",
      "https://cdn.jsdelivr.net/npm/motion@15.0.2/dist/motion.js",
      "https://unpkg.com/vue@3.5.46/dist/vue.runtime.global.prod.js",
      "https://unpkg.com/htm@3.1.1/dist/htm.js"
    ],
    connectSrc: ["'self'"],
    imgSrc: ["'self'"],
    baseUri: ["'none'"],
    formAction: ["'none'"],
    frameAncestors: ["'none'"]
  }
});
