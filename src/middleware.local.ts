//this is an example of a basic and local authenticatino with astro middleware
//this is not a secure authentication method, it is just an example
//and it doesn't do anithing because the name its middleware.local.ts
//if you want to use this authentication method, rename this file to middleware.ts

import type { MiddlewareNext } from "astro";
import { defineMiddleware } from "astro:middleware";

const protectedRoutes = ["/protected"];

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware((context, next) => {
  const authHeaders = context.request.headers.get("authorization");

  if (protectedRoutes.includes(context.url.pathname)) {
    if (authHeaders) {
      return checkLocalAuth(authHeaders, next);
    }
  }
  return next();
});

const checkLocalAuth = (authHeaders: string, next: MiddlewareNext) => {
  if (authHeaders) {
    const authValue = authHeaders.split(" ").at(-1) ?? "user:pass";
    const decodedValue = atob(authValue).split(":");
    const [user, password] = decodedValue;

    if (user === "admin" && password === "admin") {
      return next();
    }
  }

  return new Response("Unauthorized", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic real="Secure Area"',
    },
  });
};
