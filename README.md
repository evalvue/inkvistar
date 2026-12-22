# INKVISTAR Luxury Apparel & Cards

Premium React, Vite, Tailwind and Express application for equestrian apparel and personalised metal cards.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `MONGODB_URI`.
3. Start both services: `npm start`
4. Open `http://localhost:5173`

The API runs at `http://localhost:5000`. MongoDB is required for persistent enquiry/contact storage. Without `MONGODB_URI`, the frontend remains available and API persistence is explicitly disabled.

## Production

- Configure a MongoDB cluster and set environment variables.
- Configure Cloudinary credentials for artwork uploads.
- Configure SMTP credentials for customer/admin emails.
- Configure Stripe or Razorpay in the checkout; this project intentionally does not simulate payment success.
- Build with `npm run build` and deploy `dist` behind a reverse proxy.
