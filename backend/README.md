# MetroSathi Backend API Documentation

## Overview

Flask-based REST API for MetroSathi - AI-powered metro companion for Pune.

## Quick Start

### Prerequisites
- Python 3.8+
- MongoDB
- pip

### Installation

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your configuration:
# - MongoDB URI
# - Email credentials (Gmail SMTP)
# - JWT secret key

# Run the server
python app.py
```

Server will run on `http://localhost:5000`

## API Routes

### Health Check
```
GET /api/health
Response: {"status": "healthy", "message": "MetroSathi API is running"}
```

### Authentication

#### Register User
```
POST /api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210",
  "password": "securepass123",
  "residential_area": "Viman Nagar",
  "latitude": 18.5657,
  "longitude": 73.8996,
  "preferred_language": "english",
  "location_permission": true
}

Response (201):
{
  "message": "User registered successfully",
  "user_id": "507f1f77bcf86cd799439011"
}
```

#### Send OTP
```
POST /api/send-otp
Content-Type: application/json

{
  "email": "john@example.com"
}

Response (200):
{
  "message": "OTP sent successfully"
}
```

#### Verify OTP
```
POST /api/verify-otp
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "123456"
}

Response (200):
{
  "message": "OTP verified successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "residential_area": "Viman Nagar",
    "preferred_language": "english"
  }
}
```

#### Login
```
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "residential_area": "Viman Nagar",
    "preferred_language": "english"
  }
}
```

### User Management

#### Get User Profile
```
GET /api/user
Headers: Authorization: Bearer <token>

Response (200):
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210",
    "residential_area": "Viman Nagar",
    "latitude": 18.5657,
    "longitude": 73.8996,
    "preferred_language": "english",
    "location_permission": true,
    "is_verified": true,
    "created_at": "2024-02-16T10:30:00"
  }
}
```

#### Update User Profile
```
PUT /api/user
Headers: Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe Updated",
  "mobile": "9876543211",
  "residential_area": "Koregaon Park",
  "latitude": 18.5386,
  "longitude": 73.8781,
  "preferred_language": "marathi"
}

Response (200):
{
  "message": "User updated successfully",
  "user": {...}
}
```

#### Get User Rides
```
GET /api/user/rides
Headers: Authorization: Bearer <token>

Response (200):
{
  "rides": [
    {
      "_id": "507f...",
      "origin": "Viman Nagar",
      "destination": "Pune Station",
      "time": "32 min",
      "cost": "₹25",
      "co2": "2.3 kg",
      "created_at": "2024-02-16T14:20:00"
    }
  ]
}
```

#### Get User Stats
```
GET /api/user/stats
Headers: Authorization: Bearer <token>

Response (200):
{
  "stats": {
    "total_rides": 24,
    "total_co2_saved": 48.5,
    "total_distance": 84,
    "total_money_saved": 185.50,
    "avg_savings_per_ride": 7.73
  }
}
```

### Routes

#### Search Routes
```
POST /api/route-search
Headers: Authorization: Bearer <token>
Content-Type: application/json

{
  "destination": "Pune Station",
  "origin": "Viman Nagar"
}

Response (200):
{
  "routes": [
    {
      "id": 1,
      "title": "Fastest Route",
      "badge": "Fastest ⚡",
      "time": "32 min",
      "time_minutes": 32,
      "steps": ["Walk 5 min", "Bus 8 min", "Metro 15 min", "Walk 4 min"],
      "cost": "₹25",
      "cost_value": 25,
      "co2": "2.3 kg",
      "co2_value": 2.3,
      "is_fast": true,
      "is_cheap": false,
      "is_eco": false,
      "distance": 12.5
    }
  ],
  "total_distance": 12.5,
  "origin": "Viman Nagar",
  "destination": "Pune Station"
}
```

#### Book Route
```
POST /api/route-book
Headers: Authorization: Bearer <token>
Content-Type: application/json

{
  "origin": "Viman Nagar",
  "destination": "Pune Station",
  "route_id": 1,
  "co2_saved": 2.3,
  "distance": 12.5,
  "money_saved": 10.50
}

Response (201):
{
  "message": "Route booked successfully",
  "ride_id": "507f...",
  "confirmation": {
    "origin": "Viman Nagar",
    "destination": "Pune Station",
    "booking_time": "2024-02-16T14:30:00.123456"
  }
}
```

#### Get Nearest Metro
```
GET /api/nearest-metro
Headers: Authorization: Bearer <token>

Response (200):
{
  "nearest_metro": {
    "name": "Viman Nagar",
    "distance": 0.8,
    "lat": 18.5657,
    "lng": 73.8996
  },
  "nearby_metros": [
    {
      "name": "Kalyani Nagar",
      "distance": 3.2,
      "lat": 18.5575,
      "lng": 73.9156
    },
    ...
  ]
}
```

## Environment Variables

See `.env.example` for all required variables.

### Key Configuration

**MongoDB URI**: Format
```
mongodb://localhost:27017/metrosathi          # Local
mongodb+srv://user:pass@cluster.mongodb.net/metrosathi  # Atlas
```

**Email Setup (Gmail)**:
1. Enable 2-Step Verification: https://myaccount.google.com/security
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer"
4. Use the generated password in `.env`

**JWT Secret**: Generate a strong random string
```python
import secrets
secrets.token_urlsafe(32)
```

## Error Handling

All errors return JSON with appropriate HTTP status codes:

```json
{
  "error": "Error message",
  "details": "Additional details if available"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `402` - Payment Required (email not verified)
- `404` - Not Found
- `409` - Conflict (user exists)
- `500` - Server Error

## Security

- Passwords hashed with bcrypt
- JWT tokens for authentication
- CORS enabled (configure allowed origins)
- OTP expiry: 10 minutes
- Token expiry: 30 days (configurable)

## Performance Tips

1. Add database indexes on frequently queried fields:
   ```javascript
   db.users.createIndex({ "email": 1 }, { unique: true })
   db.otps.createIndex({ "expires_at": 1 }, { expireAfterSeconds: 0 })
   db.rides.createIndex({ "user_id": 1, "created_at": -1 })
   ```

2. Use connection pooling in production

3. Add rate limiting middleware

4. Cache frequent route searches

## Monitoring & Logging

Add logging to track API usage:
```python
import logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
```

## Production Deployment

```bash
# Install production server
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app

# With process manager (Supervisor/SystemD)
# See deployment guide for details
```

## Testing

```bash
# Test endpoints with curl
curl -X GET http://localhost:5000/api/health

# Or use Postman/Insomnia for API testing
```

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access if using Atlas

**Email Not Sending**
- Check Gmail credentials
- Verify app-specific password
- Check SMTP settings

**Token Errors**
- Ensure Authorization header format: `Bearer <token>`
- Check token expiry
- Regenerate token

## Support

For issues:
1. Check logs: `app.py` output
2. Verify `.env` configuration
3. Check MongoDB connection
4. Review error status codes

---

Made with ❤️ for Pune
