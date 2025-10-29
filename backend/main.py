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
