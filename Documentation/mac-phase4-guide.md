# Phase 4: Test Everything & Record Demo - Complete Guide

## Where You Are Now

You should have:
- ✅ Backend running on `localhost:8000`
- ✅ Frontend running on `localhost:3000`
- ✅ Beautiful UI with form and results panel
- ✅ page.tsx replaced with the AI Recovery System code

---

## STEP 1: Verify Both Are Running

### Terminal 1 (Backend)

Should show:
```
(venv) Hardik@IN-DEL-M6H7YPRWND backend % 
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**If not running:**
```bash
cd ~/Desktop/urban-recovery-ai/backend
source venv/bin/activate
python main.py
```

### Terminal 2 (Frontend)

Should show:
```
Hardik@IN-DEL-M6H7YPRWND frontend % 
▲ Next.js 14.x
- Local:        http://localhost:3000
```

**If not running:**
```bash
cd ~/Desktop/urban-recovery-ai/frontend
npm run dev
```

---

## STEP 2: Test in Browser

### Open Browser

Go to: `http://localhost:3000`

You should see:
- Purple gradient background ✅
- "Urban Company AI Recovery System" title
- Input form on LEFT side
- Results panel on RIGHT side (empty)

---

## STEP 3: Test Case 1 - Angry Customer

**Fill the form with:**

| Field | Value |
|-------|-------|
| Complaint Text | "AC technician was terrible. Complete waste of time and money. Never coming back!" |
| Service Type | AC Repair |
| Customer Rating | 1★ (drag slider all the way left) |
| Location | Bangalore |
| Resolution Time | 48 |
| Avg Order Value | 1200 |
| Refund Given | ✓ (checked) |
| Booking Frequency | Occasional User |

**Click:** "🔮 Predict Recovery Strategy"

### Expected Results

You should see:

| Result | Expected Value |
|--------|-----------------|
| Recovery Score | 25-35 (Low, RED) |
| Churn Risk | 70-80% |
| Sentiment | Angry |
| Recommended Service | Deep Home Cleaning |
| Satisfaction Rate | 89% |
| Discount Offer | 40% OFF |
| Offer Type | apology_voucher |
| Message | Auto-generated apology message |

**Screenshot this!** ✅

---

## STEP 4: Test Case 2 - Disappointed Customer

**Fill the form with:**

| Field | Value |
|-------|-------|
| Complaint Text | "Salon service was disappointing. Not what I expected. Quality was poor." |
| Service Type | Salon - Women |
| Customer Rating | 2★ |
| Location | Mumbai |
| Resolution Time | 24 |
| Avg Order Value | 2500 |
| Refund Given | ☐ (unchecked) |
| Booking Frequency | Regular User |

**Click:** "🔮 Predict Recovery Strategy"

### Expected Results

| Result | Expected Value |
|--------|-----------------|
| Recovery Score | 50-60 (Medium, YELLOW) |
| Churn Risk | 40-50% |
| Sentiment | Disappointed |
| Recommended Service | Spa & Massage |
| Satisfaction Rate | 92% |
| Discount Offer | 30% OFF |
| Offer Type | trust_rebuilding |

**Screenshot this!** ✅

---

## STEP 5: Test Case 3 - Neutral Customer

**Fill the form with:**

| Field | Value |
|-------|-------|
| Complaint Text | "Service had some issues but nothing major. It was okay overall." |
| Service Type | Plumbing |
| Customer Rating | 3★ |
| Location | Delhi |
| Resolution Time | 24 |
| Avg Order Value | 3500 |
| Refund Given | ☐ (unchecked) |
| Booking Frequency | Frequent User |

**Click:** "🔮 Predict Recovery Strategy"

### Expected Results

| Result | Expected Value |
|--------|-----------------|
| Recovery Score | 70-80 (High, GREEN) |
| Churn Risk | 20-30% |
| Sentiment | Neutral |
| Recommended Service | Deep Home Cleaning |
| Discount Offer | 20% OFF |
| Offer Type | discovery_offer |

**Screenshot this!** ✅

---

## STEP 6: Test Copy-to-Clipboard Feature

**After getting results:**

1. Scroll down to "PERSONALIZED MESSAGE"
2. Click: "📋 Copy to clipboard"
3. You should see: "Message copied to clipboard!" alert
4. Open Notes app or Google Docs
5. Paste (Command + V)
6. The message should paste perfectly

**Screenshot this working!** ✅

---

## STEP 7: Take Screenshots of Key Moments

**Screenshots you need:**

1. **UI Overview** - The full interface at `localhost:3000`
2. **Angry Customer Results** - Red gauge, 40% off, apology message
3. **Disappointed Customer Results** - Yellow gauge, 30% off, trust-building message
4. **Neutral Customer Results** - Green gauge, 20% off, discovery offer
5. **Copy to Clipboard Working** - Message copied successfully

---

## STEP 8: Record Loom Video (2-3 minutes)

### Download Loom

Go to: https://www.loom.com/
1. Sign up (free account)
2. Download desktop app

### Record Demo

**What to show (2-3 minutes total):**

**0:00-0:30: Problem**
- "Urban Company has 4.31M complaints but only 1.9★ external rating"
- "99% complaint resolution doesn't mean satisfaction"
- "We need to recover dissatisfied customers"

**0:30-1:00: Solution Overview**
- Point to the UI
- Explain the 3 stages:
  1. Propensity scoring (WHO is recoverable)
  2. Persona recommender (WHAT service to offer)
  3. Offer optimizer (HOW MUCH discount)

**1:00-2:00: Live Demo**
- Fill in an angry customer complaint
- Click "Predict Recovery Strategy"
- Show the results: Recovery score, sentiment, recommendation, offer
- Show the personalized message
- Copy to clipboard

**2:00-2:30: Impact**
- "Recovering 30% of dissatisfied customers = ₹29 Cr revenue uplift"
- "This is the proof of work that matters"

### Save Loom Link

After recording:
1. Click "Share"
2. Copy the public link (looks like: `https://www.loom.com/share/xxxxx`)
3. Save this link

---

## STEP 9: Troubleshooting During Tests

### Problem: "Failed to connect to API"

**Solution:**
1. Make sure backend is running in Terminal 1
2. Check: http://localhost:8000 in browser (should show message)
3. If error, restart backend:
```bash
# In Terminal 1:
Control + C (stop backend)
python main.py (restart)
```

### Problem: Results not showing

**Solution:**
1. Check browser console for errors: Command + Option + J
2. Make sure all form fields are filled
3. Try refreshing: Command + R

### Problem: Styles look weird (not purple gradient)

**Solution:**
1. Hard refresh: Command + Shift + R
2. Wait 5 seconds for styles to load
3. Check that page.tsx was saved properly

### Problem: API returns error 500

**Solution:**
1. Check backend terminal for error messages
2. Make sure `sample_data.py` and `main.py` have correct code
3. Restart backend

---

## STEP 10: Create Final Document

Create a document with:

```markdown
# Urban Company AI Recovery System - Proof of Work

## What I Built

An AI-powered system that predicts which dissatisfied customers can be recovered 
and generates personalized win-back strategies.

## Live Demo

🎥 Watch the 2-min demo: [Your Loom Link]

## Key Features

1. **Propensity Scoring** - Predicts churn risk (P(churn))
2. **Persona Recommender** - Suggests services based on lookalike analysis
3. **Offer Optimizer** - Determines optimal discount (20%, 30%, 40%)
4. **Sentiment Analysis** - Detects customer emotion from complaint
5. **Personalized Messaging** - Auto-generates recovery messages

## Results

- Recovery Score: 0-100 gauge
- Churn Risk percentage
- Recommended service with reasoning
- Optimized offer with discount depth
- Copy-to-clipboard personalized message

## Business Impact

Recovering 30% of 980K dissatisfied customers:
- 294K additional retained customers
- ₹29 Cr annual revenue uplift
- 3.5% revenue growth
- 10x+ ROI

## Tech Stack

**Backend:**
- FastAPI (Python web framework)
- Python 3.10+
- Uvicorn (ASGI server)

**Frontend:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

**Deployment Ready:**
- Backend: Railway
- Frontend: Vercel

## Testing

✅ Test Case 1: Angry Customer (1★) → 25-35 recovery score, 40% OFF
✅ Test Case 2: Disappointed (2★) → 50-60 recovery score, 30% OFF
✅ Test Case 3: Neutral (3★) → 70-80 recovery score, 20% OFF

## Files

- Backend: `/backend/main.py`, `sample_data.py`, `.env`
- Frontend: `/frontend/app/page.tsx`
- Demo: [Loom Link]
```

---

## STEP 11: Email Template

When sending to interviewer/company:

```
Subject: Built AI Recovery System for Urban Company - 2min Demo Inside

Hi [Name],

I built something over the weekend that could help Urban Company recover ₹29 Cr 
in lost revenue.

**The Problem:**
- 4.31M complaints filed in FY24
- 99% "resolution" but only 1.9★ external rating
- Dissatisfied customers churn without being recovered

**The Solution:**
I built an AI system that:
1. Predicts which dissatisfied customers are recoverable
2. Recommends high-trust services based on lookalike analysis
3. Optimizes personalized offers (20%, 30%, or 40% discount)
4. Generates empathetic recovery messages

**Live Demo:** [Loom Link - 2 minutes]

**Try it yourself:** 
- Test with: "Terrible AC service! Never coming back!"
- See: Recovery Score (25/100), Recommended: Deep Home Cleaning, Offer: 40% OFF

**Tech Stack:**
- Backend: FastAPI + Python
- Frontend: Next.js + React + TypeScript + Tailwind
- Deployment ready for Railway + Vercel

**Impact:**
- Recover 30% of 980K dissatisfied customers
- ₹29 Cr annual GMV uplift
- 10x+ ROI

Worth a 15-minute call?

[Your Name]

P.S. - The system learns that angry customers need apology vouchers (40% off) 
while disappointed customers respond better to trust-rebuilding cross-sells (30% off).
```

---

## Summary: Phase 4 Complete

**You've now:**
- ✅ Tested all 3 customer types
- ✅ Verified AI predictions work
- ✅ Taken screenshots of results
- ✅ Recorded Loom demo video
- ✅ Created final documentation
- ✅ Have email template ready

---

## Next Steps (Optional)

### If You Want to Deploy (Impressive!)

**Deploy Backend to Railway:**
```bash
cd ~/Desktop/urban-recovery-ai/backend
railway login
railway init
railway up
```

**Deploy Frontend to Vercel:**
```bash
cd ~/Desktop/urban-recovery-ai/frontend
npm install -g vercel
vercel login
vercel --prod
```

Then update Loom demo with live URLs.

---

## You're Done! 🎉

You now have:
- ✅ Strategy document
- ✅ Working AI system
- ✅ Live demo (locally or deployed)
- ✅ Video proof
- ✅ Email template

**This is infinitely better than a deck alone.**

You've built actual software that solves a real business problem.

Send the email with your Loom link and get that interview! 🚀