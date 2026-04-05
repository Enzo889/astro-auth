import { defineMiddleware } from "astro:middleware";
import { firebase } from "./firebase/config";

const protectedRoutes = ["/protected"];
const authenticatedNotAllowed = ["/login", "/register"];

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware(({ locals, url, redirect }, next) => {
  const isLoggedIn = !!firebase.auth.currentUser;
  const user = firebase.auth.currentUser;

  locals.IsLoggedIn = isLoggedIn;

  if (user) {
    locals.user = {
      avatar: user.photoURL || "",
      email: user.email!,
      name: user.displayName!,
      emailVerified: user.emailVerified,
    };
  }

  if (!isLoggedIn && protectedRoutes.includes(url.pathname)) {
    return redirect("/");
  }

  if (isLoggedIn && authenticatedNotAllowed.includes(url.pathname)) {
    return redirect("/");
  }
  return next();
});
