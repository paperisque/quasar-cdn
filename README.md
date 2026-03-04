# Quasar CDN Skeleton

A minimal, production-ready skeleton for integrating **Quasar Framework** via CDN — built on top of **Vite** + **Vue 3** + **TypeScript**.

## What is this?

This project solves a specific problem: you want to ship a **single, clean JavaScript bundle** that relies on Quasar loaded from a CDN (no bloated vendor chunks, no framework code baked into your output), while still enjoying a **full local development experience** with hot module replacement and Vue DevTools.

## Features

- **CDN-first output** — Quasar is treated as an external dependency. Your compiled bundle stays lean and references the CDN version at runtime.
- **Dev mode just works** — Quasar is available locally during development, so Vue DevTools, HMR, and all the usual tooling function without any extra setup.
- **Pinia included** — state management ready to go, also externalizable for CDN if needed.
- **TypeScript + `vue-tsc`** — full type safety out of the box.
- **Watch mode** — `buildev` and `watch` scripts for iterative builds during integration work.


## Stack

- [Vite 5](https://vitejs.dev/)
- [Vue 3](https://vuejs.org/)
- [Quasar 2](https://quasar.dev/)
- [Pinia 2](https://pinia.vuejs.org/)
- TypeScript

## Use case

Perfect for teams integrating a Vue/Quasar micro-app or widget into an existing platform (CMS, admin panel, legacy backend) where Quasar is already loaded globally via CDN and you just need to ship your app logic as a standalone bundle.

## Install example

./build/index.php

---

> Clone it, strip what you don't need, build what you do.
