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

    const updatedFormData = {
      ...formData,
      service_history: [formData.service_type]
    };

    try {
      const response = await fetch('http://localhost:8000/predict-recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFormData)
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
