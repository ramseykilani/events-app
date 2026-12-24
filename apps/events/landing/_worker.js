// The Pages production alias and custom domain share this deployment.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== 'events-landing.pages.dev') {
      return env.ASSETS.fetch(request);
    }

    url.protocol = 'https:';
    url.host = 'events.ramseykilani.ca';
    url.port = '';
    if (url.pathname === '/index.html') url.pathname = '/';
    url.pathname = url.pathname.replace(/^\/(signup|faq|privacy|terms|opt-in)(?:\.html|\/)$/, '/$1');
    return Response.redirect(url.href, 301);
  },
};
