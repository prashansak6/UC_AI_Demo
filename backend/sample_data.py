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
