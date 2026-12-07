# Bannada Chittara (Next.js 14)
npm install && npm run dev  → http://localhost:3000
- Products: lib/products.js (replace with your admin API / DB later)
- Order + payment stub: app/api/orders/route.js (Razorpay hooks noted inside)
- YouTube: lib/youtube.js reads the channel RSS feed (hourly), with an uploads-playlist embed as fallback
- Artwork is generated SVG (components/Art.js); swap for real photos with next/image
