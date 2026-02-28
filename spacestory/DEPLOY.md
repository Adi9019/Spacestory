# 🚀 Space Story Builder — Deploy in 30 Minutes!

## What's in this folder?

```
spacestory/
├── public/
│   ├── index.html       ← The app
│   ├── manifest.json    ← Makes it installable like an app
│   ├── sw.js            ← Makes it work offline
│   └── icons/           ← App icons
├── api/
│   └── story.js         ← Secret backend (hides your API key)
├── vercel.json          ← Vercel settings
└── DEPLOY.md            ← This file!
```

---

## Step 1 — Get your Anthropic API Key

1. Go to **console.anthropic.com**
2. Sign in (or create a free account)
3. Click **"API Keys"** in the left menu
4. Click **"Create Key"** → copy it somewhere safe
   - It looks like: `sk-ant-api03-...`
5. Add some credit (a few dollars goes a long way — each story costs ~$0.01)

---

## Step 2 — Deploy to Vercel (free!)

1. Go to **vercel.com** and sign up for free (use GitHub or Google)

2. Click **"Add New Project"**

3. Choose **"Upload"** (you don't need GitHub!)
   - Drag and drop this entire `spacestory` folder

4. Click **Deploy** — wait ~1 minute

5. You'll get a URL like: `spacestory-abc123.vercel.app` 🎉

---

## Step 3 — Add your API Key (the secret sauce!)

1. In Vercel, open your project
2. Go to **Settings → Environment Variables**
3. Add a new variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** paste your key from Step 1
4. Click **Save**
5. Go to **Deployments** → click **Redeploy**

---

## Step 4 — Share it! 📱

Send parents this message:

> "Hi! Here's our Space Story Builder app 🚀
> Open this link on your phone: **[your-url].vercel.app**
> Then tap Share → Add to Home Screen
> It will appear on your phone like a real app!"

---

## iPhone instructions (share with parents)
1. Open the link in **Safari** (not Chrome!)
2. Tap the **Share button** (box with arrow at bottom)
3. Scroll down → tap **"Add to Home Screen"**
4. Tap **"Add"**
5. Done! 🚀

## Android instructions
1. Open the link in **Chrome**
2. Tap the **three dots menu** (top right)
3. Tap **"Add to Home Screen"**
4. Tap **"Install"**
5. Done! 🚀

---

## 💰 Cost estimate

| Usage | Cost |
|-------|------|
| 1 story session (20 lines) | ~$0.01 |
| 30 kids × 5 sessions each | ~$1.50 |
| 1 full school year of use | ~$5–10 |

Basically free! 🎉

---

## Need help?
Something not working? The most common issues:
- **"AI not responding"** → Check your API key is saved correctly in Vercel
- **"Can't install on iPhone"** → Must use Safari, not Chrome
- **"Page not found"** → Make sure you redeployed after adding the API key
