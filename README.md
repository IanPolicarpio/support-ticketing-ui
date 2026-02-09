# 🎫 Support Ticketing UI (Thumbworx)
![Laravel](https://img.shields.io/badge/Laravel-11-red?logo=laravel)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38B2AC?logo=tailwindcss)
![Inertia](https://img.shields.io/badge/Inertia.js-v1-purple?logo=inertia)
![License](https://img.shields.io/badge/License-MIT-green)

The **Thumbworx Support Ticketing UI** is a modern, responsive, and role-aware support system interface designed for enterprise logistics platforms.
Built using **Laravel + React (Inertia.js)**, this project demonstrates a professional implementation of complex UI states, modal interactions, and data visualization.

---

## 📌 Features

- **Ticket Management:** View, sort, filter, and search support tickets in real-time.
- **Interactive Dashboard:** Status badges, priority indicators, and sorting logic (Client-side).
- **Create Ticket Modal:** Animated overlay with form validation and file upload simulation.
- **Detailed Ticket View:** Chat-style conversation interface with role-based styling (Admin vs. Client).
- **Responsive Layout:** Sidebar navigation with a clean, enterprise-grade aesthetic similar to "SmartLogistics".
- **Type-Safe Code:** Built entirely with TypeScript for robust development.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** (via Inertia.js)
- **TypeScript** (Strict typing for Props & Interfaces)
- **Tailwind CSS** (Custom Slate/Blue enterprise palette)
- **Lucide React** (Modern iconography)

### Backend
- **Laravel 11**
- **Inertia.js** (Server-side routing to React components)
- **PHP 8.2**

### Tooling
- **Vite** (Fast asset bundling)
- **NPM** & **Composer**
- **Git & GitHub**

---

## 🧪 UI Components & States

| Component | Status | Description |
|-----------|--------|-------------|
| **Ticket List** | ✅ | Sortable table with pagination and live search filtering |
| **Status Badges** | ✅ | Dynamic color-coding (Open=Blue, Urgent=Red, Resolved=Green) |
| **Create Modal** | ✅ | Animated overlay with form validation and upload preview |
| **Chat Interface** | ✅ | Distinct message bubbles for Admin vs. User roles |

---

## 🖼️ Screenshots

### 🔹 Ticket Dashboard
![Dashboard](Screenshots/dashboard.png)

### 🔹 Create Ticket Modal
![Create Modal](Screenshots/create_modal.png)

### 🔹 Ticket Details & Chat
![Ticket Details](Screenshots/ticket_details.png)

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/IanPolicarpio/support-ticketing-ui.git](https://github.com/IanPolicarpio/support-ticketing-ui.git)
   cd support-ticketing-ui

2. **Install Backend Dependencies:**
   ```bash
    composer install

3. **Install Frontend Dependencies:**
   ```bash
    npm install
    npm install lucide-react --legacy-peer-deps

4. **Environment Setup:**
   ```bash
    cp .env.example .env
    php artisan key:generate

5. **Start the Development Server: Terminal 1 (Backend):**
   ```bash
    php artisan serve

6. **Terminal 2 (Frontend Build):**
   ```bash
    npm run build

Access the App: Open http://127.0.0.1:8000 in your browser. Register a new account to see the dashboard.
