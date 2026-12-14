# WEJAY HERBAL — Full-Stack Ayurvedic & Herbal Website

**Tagline:** *Ancient Goodness for a Healthier You*  
**Brand Motto:** *Pure Nature. Pure Life.*

## Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express, Multer (multipart product photo uploads), JSON persistence (`server/data/db.json`)

## Running Locally
- **Development (API + Frontend together):**
  ```bash
  npm run dev
  ```
  - Frontend: `http://localhost:5173`
  - Backend API: `http://localhost:5000`
- **Production Build & Start:**
  ```bash
  npm run build
  npm start
  ```

## Uploading Product Photos & Setting WhatsApp Number
1. Click **Manage** in the top navigation bar (or **Owner Studio** in the footer / **Upload Original Product Photos** in the Products section).
2. Enter the Owner PIN (default local PIN: `wejay2026`, or set your own via the `ADMIN_PIN` environment variable).
3. In the **Products** tab, upload your original product photographs, enter each product name, select one of the 5 categories (*Men's Wellness*, *Blood Sugar Care*, *Blood Pressure Wellness*, *Weight Management*, *General Health & Wellness*), and add a short description.
4. In the **WhatsApp & Contact** tab, enter your WhatsApp number with country code (e.g. `919876543210`), phone number, email, and address. Every product's WhatsApp button will automatically pre-fill the product name in the enquiry message.
