# SmartStock Enterprise - Zepto Clone

Production-ready grocery delivery platform with intelligent 7-minute atomic locking.

## Tech Stack
- **Frontend:** HTML, Bootstrap 5, Vanilla JS
- **Backend:** Java Spring Boot 3
- **Database:** Supabase (PostgreSQL + Realtime)
- **Payment:** Razorpay (Test Mode)

## Key Features
- **Atomic Locking:** Items with stock < 10 are locked for 7 minutes upon adding to cart.
- **Realtime Timers:** Live countdown in the cart with extension capabilities.
- **Admin Dashboard:** Inventory management, audit logging, and live status.
- **Mobile First:** Pixel-perfect Zepto-themed orange UI.

## Setup Instructions

### Database
1. Run `supabase/schema.sql` in your Supabase SQL editor.
2. Enable Realtime for the `products` and `cart_locks` tables.

### Backend
1. Update `SmartStockAppApplication.java` with your Razorpay keys and DB credentials.
2. Run `mvn spring-boot:run` or build the JAR.

### Frontend
1. Update `script.js` with your Backend API URL and Razorpay Key ID.
2. Open `index.html` or deploy to Netlify.

## Deployment
For detailed, step-by-step instructions, see the [Deployment Guide](file:///C:/Users/user/.gemini/antigravity/brain/f1ffdf90-aa06-42eb-b521-0647b98bd05f/deployment_guide.md).

- **Frontend:** Deploy `frontend/` to Netlify.
- **Backend:** Deploy `backend/` as a Spring Boot app (Render/Railway/Heroku).
