# Phase 2: Setup Python Backend on Mac - Complete Guide

## What You're Doing in Phase 2

You'll create a Python environment and install packages needed for the AI backend. After this phase, you'll have:

```
backend/
├── venv/                    (Python virtual environment)
├── sample_data.py          (Customer data)
├── main.py                 (AI backend logic)
└── .env                    (API keys)
```

---

## Prerequisites

**Check if Python is installed:**

Open Terminal and type:
```bash
python3 --version
```

Press Enter.

**You should see:**
```
Python 3.10.x  (or higher)
```

If you see "command not found", [install Python from here](https://www.python.org/downloads/)

---

## STEP 1: Navigate to Backend Folder

**Action - Open Terminal and type:**

```bash
cd ~/Desktop/urban-recovery-ai/backend
```

Press Enter.

**Verify you're in the right place:**
- Your prompt should show: `yourname@yourcomputer backend %`
- Or type: `pwd` and press Enter
- You should see: `/Users/yourname/Desktop/urban-recovery-ai/backend`

---

## STEP 2: Create Python Virtual Environment

**Why?** Virtual environment keeps this project's packages separate from your computer's Python.

**Action - Type:**

```bash
python3 -m venv venv
```

Press Enter.

**What this does:**
- Creates a `venv` folder inside `backend/`
- Takes 10-30 seconds

**Wait for it to finish. When you see the prompt again (`%`), continue.**

**Verify it worked:**
- In Terminal, type: `ls -la`
- You should see a `venv` folder listed

---

## STEP 3: Activate Virtual Environment

**Action - Type:**

```bash
source venv/bin/activate
```

Press Enter.

**What happens:**
- Your prompt changes to show: `(venv) yourname@yourcomputer backend %`
- The `(venv)` prefix means virtual environment is active ✅

**Important:** Every time you work on this project, you need to activate it with this command.

---

## STEP 4: Install Required Packages

**Action - Type:**

```bash
pip install fastapi uvicorn openai python-dotenv
```

Press Enter.

**What this installs:**
- `fastapi` - Web framework for API
- `uvicorn` - Server to run the API
- `openai` - OpenAI library for AI features
- `python-dotenv` - Load environment variables

**What you'll see:**
```
Collecting fastapi
  Downloading fastapi-0.104.1-py3-none-any.whl (92 kB)
Installing collected packages: fastapi, uvicorn, openai, python-dotenv
Successfully installed fastapi-0.104.1 uvicorn-0.24.0 openai-0.27.8 python-dotenv-0.21.0
```

**Wait for "Successfully installed" message. Takes 1-2 minutes.**

---

## STEP 5: Create `.env` File (For API Keys)

**Action - Type:**

```bash
nano .env
```

Press Enter.

**What opens:**
- A simple text editor (nano) inside Terminal
- Blinking cursor ready for input

**Type:**

```
OPENAI_API_KEY=your_openai_api_key_here
```

**Press:** `Control + X` (hold Control, press X)

**Terminal asks:** "Save modified buffer?"

**Type:** `y` (for yes)

**Press:** `Enter`

**Verify it worked:**
- Type: `cat .env`
- Press Enter
- You should see your `.env` content

**Note:** We'll update the API key later. For now, this file is ready.

---

## STEP 6: Create `sample_data.py` File

**Action - Type:**

```bash
nano sample_data.py
```

Press Enter.

**A new nano editor opens.**

**Copy-paste the entire code below:**

```python
# sample_data.py
SAMPLE_CUSTOMERS = [
    {
        "customer_id": "UC_001",
        "complaint_text": "AC technician was 2 hours late and didn't fix the issue properly. Had to call again.",
        "service_type": "AC Repair",
        "rating": 2,
        "refund_given": True,
        "resolution_time_hours": 48,
        "service_history": ["AC Repair", "Plumbing"],
        "avg_order_value": 1200,
        "booking_frequency": "occasional",
        "location": "Bangalore"
    },
    {
        "customer_id": "UC_002",
        "complaint_text": "Salon professional did a terrible job with my haircut. Very disappointed.",
        "service_type": "Salon - Women",
        "rating": 1,
        "refund_given": False,
        "resolution_time_hours": 24,
        "service_history": ["Salon - Women", "Spa"],
        "avg_order_value": 2500,
        "booking_frequency": "regular",
        "location": "Mumbai"
    },
]

# Lookalike satisfied customers
SATISFIED_CUSTOMERS = {
    "home_maintenance": {
        "similar_to": ["AC Repair", "Plumbing", "Electrical"],
        "recommended_service": "Deep Home Cleaning",
        "satisfaction_rate": 0.89,
        "reasoning": "Customers who book home maintenance services love our deep cleaning. 89% satisfaction rate."
    },
    "beauty_wellness": {
        "similar_to": ["Salon - Women", "Salon - Men", "Spa"],
        "recommended_service": "Spa & Massage",
        "satisfaction_rate": 0.92,
        "reasoning": "Beauty service users consistently rate our spa services 4.6+★. 92% rebook within 60 days."
    },
}
```

**To paste in Terminal:**
- Right-click (or Ctrl+click on trackpad)
- Select "Paste"

**After pasting:**
- Press: `Control + X`
- Type: `y`
- Press: `Enter`

**Verify it worked:**
- Type: `ls -la`
- You should see `sample_data.py` in the list

---

## STEP 7: Create `main.py` File (The Main Backend)

**Action - Type:**

```bash
nano main.py
```

Press Enter.

**Copy-paste this entire code:**

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import openai
import os
from dotenv import load_dotenv
from sample_data import SATISFIED_CUSTOMERS

load_dotenv()

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

openai.api_key = os.getenv("OPENAI_API_KEY")

class ComplaintInput(BaseModel):
    complaint_text: str
    service_type: str
    rating: int
    refund_given: bool
    resolution_time_hours: int
    service_history: list
    avg_order_value: float
    booking_frequency: str
    location: str

@app.get("/")
def read_root():
    return {"message": "Urban Company AI Recovery API is running"}

@app.post("/predict-recovery")
async def predict_recovery(input_data: ComplaintInput):
    # STEP 1: Analyze Sentiment
    sentiment = analyze_sentiment(input_data.complaint_text)
    
    # STEP 2: Calculate Churn Risk
    churn_risk = calculate_churn_risk(input_data, sentiment)
    
    # STEP 3: Calculate Recovery Potential
    recovery_potential = calculate_recovery_potential(input_data, sentiment)
    
    # STEP 4: Calculate Recovery Score
    recovery_score = (1 - churn_risk) * recovery_potential * 100
    
    # STEP 5: Get Service Recommendation
    recommended_service = get_lookalike_recommendation(input_data.service_history)
    
    # STEP 6: Optimize Offer
    offer = optimize_offer(sentiment, recovery_score)
    
    # STEP 7: Generate Message
    message = generate_recovery_message(
        input_data.complaint_text,
        input_data.service_type,
        recommended_service,
        offer,
        sentiment
    )
    
    return {
        "recovery_score": round(recovery_score, 1),
        "churn_risk": round(churn_risk * 100, 1),
        "sentiment": sentiment,
        "recommended_service": recommended_service,
        "offer": offer,
        "personalized_message": message
    }

def analyze_sentiment(complaint_text: str) -> dict:
    """Analyze complaint sentiment"""
    complaint_lower = complaint_text.lower()
    
    if any(word in complaint_lower for word in ["terrible", "horrible", "worst", "angry", "furious"]):
        emotion = "angry"
        intensity = "high"
    elif any(word in complaint_lower for word in ["disappointed", "unhappy", "poor", "bad"]):
        emotion = "disappointed"
        intensity = "medium"
    else:
        emotion = "neutral"
        intensity = "low"
    
    return {
        "emotion": emotion,
        "intensity": intensity,
        "key_pain_points": ["service quality", "timeliness"]
    }

def calculate_churn_risk(data: ComplaintInput, sentiment: dict) -> float:
    """Calculate churn risk score"""
    risk_score = 0.0
    
    # Rating impact
    if data.rating <= 2:
        risk_score += 0.4
    elif data.rating == 3:
        risk_score += 0.2
    
    # Sentiment impact
    if sentiment["emotion"] == "angry":
        risk_score += 0.3
    elif sentiment["emotion"] == "disappointed":
        risk_score += 0.2
    
    # Resolution time impact
    if data.resolution_time_hours > 48:
        risk_score += 0.2
    
    # Refund impact
    if data.refund_given:
        risk_score += 0.1
    
    return min(risk_score, 1.0)

def calculate_recovery_potential(data: ComplaintInput, sentiment: dict) -> float:
    """Calculate recovery likelihood"""
    potential = 0.5
    
    if data.booking_frequency == "regular":
        potential += 0.2
    
    if data.avg_order_value > 2000:
        potential += 0.15
    
    if len(data.service_history) > 2:
        potential += 0.15
    
    return min(potential, 1.0)

def get_lookalike_recommendation(service_history: list) -> dict:
    """Get service recommendation based on history"""
    for service in service_history:
        for category, data in SATISFIED_CUSTOMERS.items():
            if service in data["similar_to"]:
                return {
                    "service": data["recommended_service"],
                    "satisfaction_rate": data["satisfaction_rate"],
                    "reasoning": data["reasoning"]
                }
    
    return {
        "service": "Home Deep Cleaning",
        "satisfaction_rate": 0.87,
        "reasoning": "Our most universally loved service with 87% satisfaction."
    }

def optimize_offer(sentiment: dict, recovery_score: float) -> dict:
    """Determine optimal discount"""
    if sentiment["emotion"] == "angry" or recovery_score < 40:
        return {"discount": 40, "type": "apology_voucher"}
    elif sentiment["emotion"] == "disappointed" or recovery_score < 60:
        return {"discount": 30, "type": "trust_rebuilding"}
    else:
        return {"discount": 20, "type": "discovery_offer"}

def generate_recovery_message(complaint: str, failed_service: str, 
                             recommended: dict, offer: dict, sentiment: dict) -> str:
    """Generate personalized recovery message"""
    
    if sentiment["emotion"] == "angry":
        opening = f"We sincerely apologize for the unacceptable {failed_service} experience."
    else:
        opening = f"We're truly sorry about your {failed_service} experience."
    
    message = f"""{opening}

We want to rebuild your trust. Try our {recommended['service']} - {recommended['reasoning']}

Here's {offer['discount']}% off your next booking as an apology.

Book now and give us one more chance to make it right.

- Urban Company Team"""
    
    return message

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

**After pasting:**
- Press: `Control + X`
- Type: `y`
- Press: `Enter`

**Verify:**
- Type: `ls -la`
- You should see `main.py` in the list

---

## STEP 8: Test the Backend

**Action - Type:**

```bash
python main.py
```

Press Enter.

**What you should see:**

```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

**This means your backend is RUNNING! ✅**

**Don't close this Terminal window.** Keep it open (your backend is running).

---

## STEP 9: Test the API (In a New Terminal)

**Open a NEW Terminal window** (don't close the first one):

```bash
Command + T  (opens new Terminal tab)
```

**Or:** Command + N (opens new Terminal window)

**Type:**

```bash
curl http://localhost:8000
```

Press Enter.

**You should see:**

```json
{"message":"Urban Company AI Recovery API is running"}
```

**This confirms the backend is working! ✅**

---

## Summary of Phase 2

You've created:
```
backend/
├── venv/                 ✅ Python environment
├── sample_data.py        ✅ Customer data
├── main.py              ✅ AI backend logic
├── .env                 ✅ API keys file
```

**Current status:**
- ✅ Backend running on port 8000
- ✅ Ready for frontend

---

## What's in Each File

| File | Purpose |
|------|---------|
| `venv/` | Python packages (don't touch) |
| `sample_data.py` | Sample customer data for testing |
| `main.py` | AI logic (sentiment, churn risk, recommendations, offers) |
| `.env` | Stores API keys securely |

---

## Troubleshooting

### Problem: "command not found: python3"
**Solution:** Install Python from https://www.python.org/downloads/

### Problem: "ModuleNotFoundError: No module named 'fastapi'"
**Solution:** Make sure you ran:
```bash
pip install fastapi uvicorn openai python-dotenv
```
And that `(venv)` shows in your prompt.

### Problem: "Address already in use"
**Solution:** Port 8000 is busy. Stop backend (Ctrl+C) and restart.

### Problem: Backend won't start
**Solution:**
1. Make sure `(venv)` is active
2. Make sure all 3 files exist: `sample_data.py`, `main.py`, `.env`
3. Check: `ls -la` should show all files

### Problem: Can't save file in nano
**Solution:**
- Press: `Control + X`
- See "Save modified buffer? (Y/N)"
- Type: `y`
- Press: `Enter`

---

## Keep Backend Running

**Important:** Keep Terminal #1 running with the backend server.

Your setup now looks like:

```
Terminal #1: Backend running on port 8000
Terminal #2: Ready for frontend commands
```

---

## Next Steps

When you're ready for **Phase 3 (Frontend Setup)**:

1. **Keep Terminal #1 open** (backend keeps running)
2. **Use Terminal #2** for frontend commands
3. Message me and we'll create the Next.js frontend

---

## Commands to Remember

| What | Command |
|-----|---------|
| Go to backend | `cd ~/Desktop/urban-recovery-ai/backend` |
| Activate venv | `source venv/bin/activate` |
| Install packages | `pip install fastapi uvicorn openai python-dotenv` |
| Run backend | `python main.py` |
| Stop backend | `Control + C` |
| Test API | `curl http://localhost:8000` |

---

## 🎉 Congrats!

You've completed **Phase 2**. Your AI backend is running!

**Next:** Phase 3 (Frontend Setup)

**Status:**
- ✅ Phase 1: Folder structure
- ✅ Phase 2: Python backend
- ⏳ Phase 3: Next.js frontend (coming next)