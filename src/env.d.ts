/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare namespace App {
  interface Locals {
    IsLoggedIn: boolean;
    user: {
      name: string;
      email: string;
      avatar: string;
      emailVerified: boolean;
    };
  }
}

interface ImportMetaEnv {
  readonly PUBLIC_WEBSITE_URL: string;
  readonly PUBLIC_API_KEY: string;
  readonly PUBLIC_AUTH_DOMAIN: string;
  readonly PUBLIC_PROJECT_ID: string;
  readonly PUBLIC_STORAGE_BUCKET: string;
  readonly PUBLIC_MESSAGING_SENDER_ID: string;
  readonly PUBLIC_APP_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
