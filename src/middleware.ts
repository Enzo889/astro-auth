import { defineMiddleware } from "astro:middleware";

const protectedRoutes = ["/protected"];

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware((context, next) => {
  const authHeaders = context.request.headers.get("authorization");

  if (protectedRoutes.includes(context.url.pathname)) {
    if (authHeaders) {
      return next();
    }

    return new Response("Unauthorized", {
      status: 401,
      headers: {
        "www-authenticate": 'Basic real="Secure Area',
      },
    });
  }
  return next();
});
