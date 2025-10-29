# Phase 3: Setup Next.js Frontend on Mac - Complete Guide

## Prerequisites

**Make sure:**
1. ✅ Backend is running (keep Terminal 1 open with `python main.py` running)
2. ✅ You have Node.js installed

**Check Node.js:**

Open a **NEW Terminal window** and type:

```bash
node --version
```

Press Enter.

**You should see:**
```
v20.x.x  (or higher)
```

If you see "command not found", download from: https://nodejs.org/

---

## STEP 1: Navigate to Frontend Folder

**In the NEW Terminal, type:**

```bash
cd ~/Desktop/urban-recovery-ai/frontend
```

Press Enter.

**Verify:** Your prompt should show:
```
Hardik@IN-DEL-M6H7YPRWND frontend %
```

---

## STEP 2: Create Next.js App

**Type:**

```bash
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir
```

Press Enter.

**This will ask you questions. Answer like this:**

```
✔ Would you like to use TypeScript? › Yes
✔ Would you like to use ESLint? › Yes
✔ Would you like to use Tailwind CSS? › Yes
✔ Would you like to use `src/` directory? › No
✔ Would you like to use App Router? › Yes
✔ Would you like to customize the default import alias? › No
```

**Just press Enter for each question** (it defaults to the correct answers).

**What this does:**
- Creates a full Next.js project
- Installs all dependencies
- Takes 2-3 minutes

**Wait for it to finish. You'll see:**
```
✔ Initialized a git repository
```

---

## STEP 3: Verify Installation

**Type:**

```bash
ls -la
```

Press Enter.

**You should see:**
```
node_modules/          (folder with packages)
app/                   (folder with code)
public/                (folder with images)
package.json           (file)
package-lock.json      (file)
next.config.js         (file)
...and more
```

---

## STEP 4: Create the Main UI File

**Open VS Code:**

1. Download [VS Code](https://code.visualstudio.com/) if you don't have it
2. Open VS Code
3. Drag the `urban-recovery-ai` folder into VS Code

**In VS Code:**
1. Navigate to: `frontend/app/page.tsx`
2. Delete all content in that file
3. Copy-paste the entire code below:

```typescript
'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    complaint_text: '',
    service_type: 'AC Repair',
    rating: 2,
    refund_given: true,
    resolution_time_hours: 48,
    service_history: ['AC Repair'],
    avg_order_value: 1200,
    booking_frequency: 'occasional',
    location: 'Bangalore'
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Call backend API
      const response = await fetch('http://localhost:8000/predict-recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to connect to API. Make sure backend is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Urban Company AI Recovery System
          </h1>
          <p className="text-gray-600">
            Predict recovery potential and generate personalized win-back strategies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* INPUT FORM */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Customer Data</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Complaint Text *
                </label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={4}
                  value={formData.complaint_text}
                  onChange={(e) => setFormData({...formData, complaint_text: e.target.value})}
                  placeholder="e.g., AC technician was late and didn't fix the issue properly..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Service Type
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={formData.service_type}
                    onChange={(e) => setFormData({...formData, service_type: e.target.value})}
                  >
                    <option>AC Repair</option>
                    <option>Plumbing</option>
                    <option>Salon - Women</option>
                    <option>Salon - Men</option>
                    <option>Home Cleaning</option>
                    <option>Spa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Location
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  >
                    <option>Bangalore</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Hyderabad</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Customer Rating: {formData.rating}★
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1★ Poor</span>
                  <span>5★ Excellent</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Resolution Time (hours)
                  </label>
                  <input
                    type="number"
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={formData.resolution_time_hours}
                    onChange={(e) => setFormData({...formData, resolution_time_hours: parseInt(e.target.value)})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Avg Order Value (₹)
                  </label>
                  <input
                    type="number"
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    value={formData.avg_order_value}
                    onChange={(e) => setFormData({...formData, avg_order_value: parseFloat(e.target.value)})}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.refund_given}
                    onChange={(e) => setFormData({...formData, refund_given: e.target.checked})}
                    className="mr-2 w-4 h-4"
                  />
                  <span className="text-sm">Refund Given</span>
                </label>

                <div className="flex-1">
                  <select
                    className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                    value={formData.booking_frequency}
                    onChange={(e) => setFormData({...formData, booking_frequency: e.target.value})}
                  >
                    <option value="occasional">Occasional User</option>
                    <option value="regular">Regular User</option>
                    <option value="frequent">Frequent User</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Analyzing...' : '🔮 Predict Recovery Strategy'}
              </button>
            </form>
          </div>

          {/* RESULTS PANEL */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Recovery Strategy</h2>
            
            {!result && (
              <div className="text-center text-gray-400 py-20">
                <div className="text-6xl mb-4">📊</div>
                <p>Enter customer data and click<br/>"Predict Recovery Strategy"</p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                {/* Recovery Score */}
                <div className="text-center bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl">
                  <div className="text-6xl font-bold text-indigo-600 mb-2">
                    {result.recovery_score}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">RECOVERY SCORE</div>
                  <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
                    <div 
                      className={`h-4 rounded-full transition-all ${
                        result.recovery_score > 60 ? 'bg-green-500' : 
                        result.recovery_score > 40 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{width: `${Math.min(result.recovery_score, 100)}%`}}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>Low</span>
                    <span>Medium</span>
                    <span>High</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">
                      {result.churn_risk}%
                    </div>
                    <div className="text-xs text-gray-600">Churn Risk</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-lg font-bold text-purple-600 capitalize">
                      {result.sentiment.emotion}
                    </div>
                    <div className="text-xs text-gray-600">Sentiment</div>
                  </div>
                </div>

                {/* Recommended Service */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <div className="font-semibold text-sm text-gray-600 mb-1">
                    RECOMMENDED SERVICE
                  </div>
                  <div className="text-lg font-bold text-blue-700">
                    {result.recommended_service.service}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {result.recommended_service.reasoning}
                  </p>
                  <div className="mt-2 text-sm font-medium text-blue-600">
                    ✓ {(result.recommended_service.satisfaction_rate * 100).toFixed(0)}% satisfaction rate
                  </div>
                </div>

                {/* Offer */}
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                  <div className="font-semibold text-sm text-gray-600 mb-1">
                    OPTIMIZED OFFER
                  </div>
                  <div className="text-3xl font-bold text-green-600">
                    {result.offer.discount}% OFF
                  </div>
                  <div className="text-sm text-gray-600 capitalize mt-1">
                    {result.offer.type.replace('_', ' ')}
                  </div>
                </div>

                {/* Message */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="font-semibold text-sm text-gray-600 mb-2">
                    PERSONALIZED MESSAGE
                  </div>
                  <div className="text-sm text-gray-700 whitespace-pre-wrap bg-white p-3 rounded border">
                    {result.personalized_message}
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(result.personalized_message);
                      alert('Message copied to clipboard!');
                    }}
                    className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    📋 Copy to clipboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
```

4. **Save the file:** Command + S

---

## STEP 5: Run Frontend

**In Terminal (frontend folder), type:**

```bash
npm run dev
```

Press Enter.

**You should see:**

```
  ▲ Next.js 14.x
  - Local:        http://localhost:3000
  - Environments: .env.local
```

---

## STEP 6: Open in Browser

**Open your browser and go to:**

```
http://localhost:3000
```

**You should see:**
- Beautiful UI with input form on the left
- Results panel on the right
- Purple gradient background
- Recovery prediction button

---

## STEP 7: Test the Complete System

**Make sure BOTH are running:**
1. Terminal 1: Backend on `localhost:8000` (running `python main.py`)
2. Terminal 2: Frontend on `localhost:3000` (running `npm run dev`)

**Test with this complaint:**

**Input:**
- Complaint: "AC technician was terrible. Never coming back."
- Service: AC Repair
- Rating: 1★
- Refund: Yes (checked)
- Location: Bangalore
- Click: "🔮 Predict Recovery Strategy"

**Expected Output:**
- Recovery Score: ~25-35 (Low/Red)
- Churn Risk: High (~70%)
- Sentiment: Angry
- Recommended: Deep Home Cleaning (89% satisfaction)
- Offer: 40% OFF (apology voucher)
- Message: Auto-generated personalized message

---

## Summary: What You Have Now

```
frontend/
├── app/
│   └── page.tsx          ✅ Main UI component
├── node_modules/         ✅ All packages
├── package.json          ✅ Configuration
└── ... (other Next.js files)
```

**Status:**
- ✅ Phase 1: Folder structure
- ✅ Phase 2: Python backend (running on port 8000)
- ✅ Phase 3: Next.js frontend (running on port 3000)

---

## What's Next?

You now have:
1. ✅ Working AI backend
2. ✅ Beautiful UI frontend
3. ✅ Real predictions happening in real-time

**Next steps:**
1. Test with different complaints
2. Take screenshots of interesting results
3. When ready: Deploy to Railway + Vercel
4. Record Loom video showing it in action
5. Create final submission with live demo link

---

## Troubleshooting Phase 3

### Problem: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Problem: "Cannot find module"
**Solution:** In frontend folder, run:
```bash
npm install
```

### Problem: Frontend can't connect to backend
**Solution:** 
1. Make sure backend is running (Terminal 1)
2. Check: http://localhost:8000 loads
3. If error shows, click the error and check console

### Problem: Port 3000 already in use
**Solution:**
```bash
npm run dev -- -p 3001
```
This runs frontend on port 3001 instead.

---

## 🎉 Congrats!

You now have a **fully working AI recovery system** with:
- Real AI predictions
- Beautiful UI
- Working backend API
- Live testing capability

**This is your proof of work!**

Now:
1. Test it thoroughly
2. Take screenshots
3. Record a Loom video
4. Deploy (optional but impressive)

Message me when you want to move to the next phase! 🚀