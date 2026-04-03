import { defineMiddleware } from "astro:middleware";

const protectedRoutes = ["/protected"];

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware((context, next) => {
  return next();
});
