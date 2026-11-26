# RythuConnect – Farmer & Admin Console (రైతు కనెక్ట్)

Dedicated administrative and farmer-facing web application for **RythuConnect – Smart Farmer-to-Customer Marketplace**.

Connected with the shared Node.js/Express REST backend and MongoDB Atlas / SQLite databases, running concurrently alongside the Customer Marketplace.

---

## 🌾 Features & Capabilities

### 1. Farmer Command Console (`/farmer`)
- **Produce Catalog Management:** Add, edit, adjust stock, and remove farm produce listings.
- **Produce Moderation Status:** Real-time visibility of status (`PENDING_APPROVAL`, `APPROVED`, `REJECTED`). Once approved by the administrator, listings immediately go live on the customer marketplace.
- **Incoming Harvest Orders:** Receive real-time orders placed by customers, view customer delivery address and contact information, and advance order state (`CONFIRMED` → `PACKED` → `OUT_FOR_DELIVERY`).
- **Doorstep Handover OTP Verification:** Integrated with customer-generated 6-digit OTPs to guarantee physical delivery and authenticate farmer payouts.
- **Node.js Stream CSV Export:** Live CSV sales reporting streamed directly from the syllabus streaming pipeline.

### 2. Platform Administration Console (`/admin`)
- **Fixed Admin Access:**
  - **Email:** `tchitrayadav9@gmail.com`
  - **Password:** `Chitra@2516`
- **Platform Analytics & GMV:** Real-time visibility of gross sales, total registered farmers across Andhra Pradesh & Telangana mandals, total customer orders, and pending review counts.
- **Pattadar Passbook KYC Verification:** Review submitted farmer applications with land acreage, district, and Pattadar passbook / KCC credentials. One-click Approve or Reject.
- **Produce Moderation Queue:** Review harvest items submitted by farmers before publication to ensure quality standards. One-click Approve to publish to the Customer Marketplace.
- **Global Order Oversight:** Real-time monitoring of all orders across all districts.

### 3. Delivery Dispatcher (`/delivery-dispatch`)
- Quick 6-digit customer OTP verification tool for delivery agents and farmers during doorstep handovers.

---

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (Custom AgriTech theme)
- **Icons:** Lucide React
- **Routing:** React Router v7
- **HTTP Client:** Axios (with automated JWT Bearer interceptor)
- **Dev Server Port:** `5174` (runs simultaneously with Customer app on `5173`)

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_CUSTOMER_PORTAL_URL=http://localhost:5173
```

### 3. Start Development Server
```bash
npm run dev
```
The console will be accessible at: **`http://localhost:5174`**

---

## 🔗 Connected Portals & Repositories

| Portal | URL / Port | Repository |
| :--- | :--- | :--- |
| **Customer Marketplace** | `http://localhost:5173` | [RYTHUCONNECT](https://github.com/tchitrayadav9-gif/RYTHUCONNECT) |
| **Farmer & Admin Console** | `http://localhost:5174` | [RYTHU_CONNECT_ADMIN](https://github.com/tchitrayadav9-gif/RYTHU_CONNECT_ADMIN) |
| **Shared Backend API** | `http://localhost:5000` | Port 5000 (MongoDB Atlas + SQLite) |
