export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.jeklar.com") {
      url.hostname = "jeklar.com";
      return Response.redirect(url.toString(), 301);
    }
    // Old GitHub Pages links (and the app's paywall) used .html paths.
    const legacy = url.pathname.match(/^\/(privacy|terms|support)\.html$/);
    if (legacy) return Response.redirect(`${url.origin}/${legacy[1]}`, 301);
    return env.ASSETS.fetch(request);
  },
};
