import helmet from "helmet";
function csp(imgSrc) {
  return helmet.contentSecurityPolicy({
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
      imgSrc: imgSrc,
      baseUri: ["'none'"],
      formAction: ["'none'"],
      frameAncestors: ["'none'"]
    }
  });
}
export const indexCsp = csp(["'self'", "https://external-content.duckduckgo.com"]);
export const dashCsp = csp(["'self'", "https://external-content.duckduckgo.com"]);
