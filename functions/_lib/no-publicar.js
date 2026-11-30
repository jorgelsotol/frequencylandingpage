// Archivos internos del repo (CLAUDE.md y design-system/) que Cloudflare
// Pages publicaría por estar en la raíz. Responden con la página 404.
export async function noPublicar({ request, env }) {
  const pagina = await env.ASSETS.fetch(new URL("/404.html", request.url));
  return new Response(pagina.body, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
