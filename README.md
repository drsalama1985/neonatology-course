# Neonatology MCQ Course - Registration

## 🚀 How to Deploy (5 Minutes)

### 1. Add your Google Apps Script URL

Open `src/NeonatologyRegistration.jsx`, find this line:

```javascript
const SCRIPT_URL = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";
```

Replace with your real URL.

### 2. Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import this folder
4. Click Deploy
5. Done!

### 3. Test Locally (Optional)

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## 📁 Project Structure

```
src/
├── NeonatologyRegistration.jsx  ← The form
├── main.jsx                      ← Entry point
└── index.css                     ← Styles
```

## 🛠️ Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide Icons

## 📊 Backend

Form data is sent to Google Apps Script which saves to Google Sheets and sends email notifications.
