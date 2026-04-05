import { firebase } from "@/firebase/config";
import { z } from "astro/zod";
import { defineAction } from "astro:actions";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  type AuthError,
} from "firebase/auth";

export const registerUser = defineAction({
  accept: "form",
  input: z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(6),
    remember_me: z.boolean().optional(),
  }),
  handler: async ({ email, name, password, remember_me }, { cookies }) => {
    if (remember_me) {
      cookies.set("email", email, {
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 365), // 1 year
        path: "/",
      });
    } else {
      cookies.delete("email", {
        path: "/",
      });
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        firebase.auth,
        email,
        password,
      );

      //update user profile

      await updateProfile(firebase.auth.currentUser!, {
        displayName: name,
      });

      //email verification
      await sendEmailVerification(firebase.auth.currentUser!, {
        url: `${import.meta.env.PUBLIC_WEBSITE_URL}/protected?emailVerified=true`,
      });

      // return user data
      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        emailVerified: userCredential.user.emailVerified,
      };
    } catch (error) {
      const firebaseError = error as AuthError;

      if (firebaseError.code === "auth/email-already-in-use") {
        throw new Error("El correo ya está en uso");
      }

      if (firebaseError.code === "auth/invalid-email") {
        throw new Error("El correo es inválido");
      }

      if (firebaseError.code === "auth/weak-password") {
        throw new Error("La contraseña es muy débil");
      }

      throw new Error("Error al registrar el usuario");
    }
  },
});
