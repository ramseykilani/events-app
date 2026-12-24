// Only the old production hostname moves. Leave branch previews independent.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== 'shared-events.pages.dev') return env.ASSETS.fetch(request);

    // Old policy links already have direct destinations on the landing site.
    const legal = url.pathname.match(/^\/(privacy|terms|opt-in)(?:\.html|\/)?$/);
    const screenshot = url.pathname === '/opt-in-signin.png';
    url.protocol = 'https:';
    url.hostname = legal || screenshot ? 'events.ramseykilani.ca' : 'app.events.ramseykilani.ca';
    url.port = '';
    if (legal) url.pathname = '/' + legal[1];
    return Response.redirect(url.href, 301);
  },
};
