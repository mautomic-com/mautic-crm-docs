// Astro writes the pages to the root of dist/, while visitors ask for them under this path.
const BASE = '/mautic-crm/docs';

// Pages that have a new address
const MOVED = {
	'/integrations/ask-claude/': '/integrations/mcp-server/',
};

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname === '/' || url.pathname === BASE) {
			url.pathname = `${BASE}/`;
			return Response.redirect(url.toString(), 301);
		}

		const moved = MOVED[url.pathname.slice(BASE.length).replace(/\/?$/, '/')];
		if (moved && url.pathname.startsWith(`${BASE}/`)) {
			url.pathname = BASE + moved;
			return Response.redirect(url.toString(), 301);
		}

		const inDocs = url.pathname.startsWith(`${BASE}/`);
		if (inDocs) {
			url.pathname = url.pathname.slice(BASE.length);
		}

		const response = await env.ASSETS.fetch(new Request(url.toString(), request));

		// Cloudflare adds a missing slash at the end of an address, but doesn't know about the path in front of it.
		const location = response.headers.get('Location');
		if (inDocs && location?.startsWith('/')) {
			const headers = new Headers(response.headers);
			headers.set('Location', BASE + location);
			return new Response(null, { status: response.status, headers });
		}

		return response;
	},
};
