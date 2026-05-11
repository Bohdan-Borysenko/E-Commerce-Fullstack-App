# Exclusive E-Commerce — Fullstack App (Frontend Part)

A modern online electronics store based on the "Exclusive" template. The project was created to demonstrate skills in developing scalable single-page applications (SPAs) using React and TypeScript.

## Project Demonstration
![Application Demo](./rr.gif)

## Technology stack (Frontend)
* **React 18** + **TypeScript**
* **Tailwind CSS** — for fast and responsive layout.
* **Zustand** — quick status check (State Management).
* **React Router v6** — Dynamic navigation and URL parameter handling.
* **Lucide React** — modern icons.
* **React Hot Toast** — interactive notifications.

## Implemented features
- **Live Search:** Instant product filtering by name using the global state.
- **Shopping Cart:** A complete cycle (add, delete, update) with data saved in `LocalStorage`.
- **Dynamic pages:** Product Page (`/product/:id`) retrieves data based on URL parameters.
- **Form validation:** Real-time error handling during sign-up.
- **Checkout:** The process of placing an order and calculating the total amount.
- **Adaptability:** Full support for desktop and mobile versions.

## Installation and Startup

1. Clone a repository:
   bash
   git clone https://github.com/твой-логин/exclusive-ecommerce.git
   
2. Set dependencies:
   bash
   npm install
   
3. Launch the project:
   bash
   npm run dev
   

## 🗺 План развития (Roadmap)
- [ ] Подключение **FastAPI** (Python) в качестве бэкенда.
- [ ] Реализация JWT-авторизации.
- [ ] Интеграция с PostgreSQL.
- [ ] Подключение платежной системы (Stripe).