# Astro Auth Example 🔥🚀

A complete and modern reference implementation for **Firebase Authentication** using **Astro**, focusing on security, performance, and beautiful aesthetics.

This project demonstrates how to handle authentication robustly via **Astro Server Actions** and **HTTP-only cookies**, keeping the frontend secure and fast through SSR (Server-Side Rendering).

## ✨ Features

- **Secure by Default:** Utilizes HTTP-only cookies and CSRF protections built into Astro server actions, avoiding client-side state vulnerabilities.
- **Fast & SEO Friendly:** Next-generation SSR powers instant page loads without client-side jumping or hydration flashes.
- **Modern Aesthetic:** Sophisticated custom design system using Tailwind CSS v4, built around a curated color palette:
  - **Mocha Berry:** `#7B4955`
  - **Soft Vanilla:** `#F4EDDB`
- **Dynamic Interactions:** Refined hover states, micro-animations, and frosted glass (backdrop-blur) effects for a premium feel.

## 🚀 Getting Started

### Prerequisites

- Node.js `22.12.0` or higher
- A Firebase project with Authentication enabled (Email/Password & Google Auth)

### Environment Setup

1. Clone this repository.
2. Rename `.env.template` to `.env`.
3. Add your Firebase admin and client credentials.

### Installation & Execution

```bash
# Install dependencies
pnpm install

# Start local development server
pnpm dev
```

Visit `http://localhost:4321` to see the application in action.

## 🗂️ Project Structure

- `src/actions/`: Astro Server Actions handling Firebase logic (login, logout, register).
- `src/components/`: Reusable UI elements, including the sophisticated `Navbar.astro`.
- `src/layouts/`: Core layout wrappers enforcing the Vanilla & Mocha Berry aesthetic.
- `src/pages/`: Main application routes (Home, Login, Register, Protected Profile, 404).

## 🛠️ Stack

- **Framework:** [Astro](https://astro.build)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Auth Service:** [Firebase](https://firebase.google.com)
- **Deployment Build:** `@astrojs/netlify`

## 💡 Why Astro + Firebase?

This repository is perfect for developers moving away from heavy SPAs who want to deliver ship-ready, secure authentication flows utilizing Web APIs and Astro's powerful server capabilities.
