from flask import Blueprint, request, jsonify, current_app
from functools import wraps
from bson import ObjectId
from datetime import datetime
from utils.helpers import verify_token
from db import mongo

routes_bp = Blueprint('routes', __name__)

def token_required(f):
    """Decorator to verify JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(' ')[1]
            except:
                return jsonify({'error': 'Invalid token format'}), 401
        
        if not token:
            return jsonify({'error': 'Token is missing'}), 401
        
        payload = verify_token(token)
        if not payload:
            return jsonify({'error': 'Invalid or expired token'}), 401
        
        return f(payload, *args, **kwargs)
    
    return decorated

# Sample metro stations data (in production, fetch from database or Google Maps)
METRO_STATIONS = {
    'Viman Nagar': {'lat': 18.5657, 'lng': 73.8996},
    'Aundh': {'lat': 18.5505, 'lng': 73.8345},
    'Baner': {'lat': 18.5607, 'lng': 73.8187},
    'Hadapsar': {'lat': 18.5205, 'lng': 73.9567},
    'Kalyani Nagar': {'lat': 18.5575, 'lng': 73.9156},
    'Koregaon Park': {'lat': 18.5386, 'lng': 73.8781},
    'Shivajinagar': {'lat': 18.5295, 'lng': 73.8532},
    'Kothrud': {'lat': 18.5231, 'lng': 73.8213},
    'Pune Station': {'lat': 18.5293, 'lng': 73.8477},
    'Camp': {'lat': 18.5244, 'lng': 73.8618}
}

def calculate_distance(lat1, lng1, lat2, lng2):
    """Calculate approximate distance in km (simplified)"""
    import math
    R = 6371  # Earth's radius in km
    lat1_rad = math.radians(lat1)
    lat2_rad = math.radians(lat2)
    delta_lat = math.radians(lat2 - lat1)
    delta_lng = math.radians(lng2 - lng1)
    
    a = math.sin(delta_lat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(delta_lng/2)**2
    c = 2 * math.asin(math.sqrt(a))
    
    return R * c

@routes_bp.route('/route-search', methods=['POST'])
@token_required
def search_routes(payload):
    """Search for routes between two locations"""
    try:
        data = request.get_json()
        
        if not data.get('destination'):
            return jsonify({'error': 'Destination is required'}), 400
        
        user_id = ObjectId(payload['user_id'])
        destination = data['destination']
        origin = data.get('origin', 'Current Location')
        
        # Get user location
        user = mongo.db.users.find_one({'_id': user_id})
        user_lat = user.get('latitude', 18.5244)
        user_lng = user.get('longitude', 73.8618)
        
        # Find destination coordinates
        dest_lat = METRO_STATIONS.get(destination, {}).get('lat')
        dest_lng = METRO_STATIONS.get(destination, {}).get('lng')
        
        if not dest_lat or not dest_lng:
            return jsonify({'error': 'Destination not found'}), 404
        
        # Calculate distance
        distance = calculate_distance(user_lat, user_lng, dest_lat, dest_lng)
        
        # Generate sample routes
        routes = [
            {
                'id': 1,
                'title': 'Fastest Route',
                'badge': 'Fastest ⚡',
                'time': '32 min',
                'time_minutes': 32,
                'steps': ['Walk 5 min', 'Bus 8 min', 'Metro 15 min', 'Walk 4 min'],
                'cost': '₹25',
                'cost_value': 25,
                'co2': '2.3 kg',
                'co2_value': 2.3,
                'is_eco': False,
                'is_cheap': False,
                'is_fast': True,
                'distance': round(distance, 2)
            },
            {
                'id': 2,
                'title': 'Most Economical',
                'badge': 'Cheapest 💰',
                'time': '48 min',
                'time_minutes': 48,
                'steps': ['Walk 6 min', 'Bus 10 min', 'Metro 22 min', 'Walk 10 min'],
                'cost': '₹15',
                'cost_value': 15,
                'co2': '1.8 kg',
                'co2_value': 1.8,
                'is_eco': False,
                'is_cheap': True,
                'is_fast': False,
                'distance': round(distance, 2)
            },
            {
                'id': 3,
                'title': 'Eco Friendly',
                'badge': 'Eco 🌱',
                'time': '52 min',
                'time_minutes': 52,
                'steps': ['Walk 12 min', 'Cycle 15 min', 'Metro 20 min', 'Walk 5 min'],
                'cost': '₹18',
                'cost_value': 18,
                'co2': '0.9 kg',
                'co2_value': 0.9,
                'is_eco': True,
                'is_cheap': False,
                'is_fast': False,
                'distance': round(distance, 2)
            }
        ]
        
        return jsonify({
            'routes': routes,
            'total_distance': round(distance, 2),
            'origin': origin,
            'destination': destination
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@routes_bp.route('/route-book', methods=['POST'])
@token_required
def book_route(payload):
    """Book a route"""
    try:
        data = request.get_json()
        
        if not all(k in data for k in ['origin', 'destination', 'route_id']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        user_id = ObjectId(payload['user_id'])
        
        # Create ride record
        ride = {
            'user_id': user_id,
            'origin': data['origin'],
            'destination': data['destination'],
            'route_id': data['route_id'],
            'status': 'confirmed',
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow(),
            'co2_saved': data.get('co2_saved', 0),
            'distance': data.get('distance', 0),
            'money_saved': data.get('money_saved', 0)
        }
        
        result = mongo.db.rides.insert_one(ride)
        
        return jsonify({
            'message': 'Route booked successfully',
            'ride_id': str(result.inserted_id),
            'confirmation': {
                'origin': data['origin'],
                'destination': data['destination'],
                'booking_time': datetime.utcnow().isoformat()
            }
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@routes_bp.route('/nearest-metro', methods=['GET'])
@token_required
def get_nearest_metro(payload):
    """Get nearest metro station"""
    try:
        user_id = ObjectId(payload['user_id'])
        
        # Get user location
        user = mongo.db.users.find_one({'_id': user_id})
        user_lat = user.get('latitude', 18.5244)
        user_lng = user.get('longitude', 73.8618)
        
        # Calculate distance to all stations
        stations = []
        for station_name, coords in METRO_STATIONS.items():
            dist = calculate_distance(user_lat, user_lng, coords['lat'], coords['lng'])
            stations.append({
                'name': station_name,
                'distance': round(dist, 2),
                'lat': coords['lat'],
                'lng': coords['lng']
            })
        
        # Sort by distance
        stations.sort(key=lambda x: x['distance'])
        
        return jsonify({
            'nearest_metro': stations[0],
            'nearby_metros': stations[:5]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
