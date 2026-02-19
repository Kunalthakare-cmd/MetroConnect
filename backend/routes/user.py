from flask import Blueprint, request, jsonify, current_app
from functools import wraps
from bson import ObjectId
from datetime import datetime
from utils.helpers import verify_token
from db import mongo

user_bp = Blueprint('user', __name__)

def token_required(f):
    """Decorator to verify JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        # Get token from headers
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(' ')[1]
            except:
                return jsonify({'error': 'Invalid token format'}), 401
        
        if not token:
            return jsonify({'error': 'Token is missing'}), 401
        
        # Verify token
        payload = verify_token(token)
        if not payload:
            return jsonify({'error': 'Invalid or expired token'}), 401
        
        return f(payload, *args, **kwargs)
    
    return decorated

@user_bp.route('/user', methods=['GET'])
@token_required
def get_user(payload):
    """Get user profile"""
    try:
        user = mongo.db.users.find_one({'_id': ObjectId(payload['user_id'])})
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify({
            'user': {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'mobile': user['mobile'],
                'residential_area': user['residential_area'],
                'latitude': user.get('latitude', 0),
                'longitude': user.get('longitude', 0),
                'preferred_language': user['preferred_language'],
                'location_permission': user['location_permission'],
                'is_verified': user['is_verified'],
                'created_at': user['created_at'].isoformat() if 'created_at' in user else None
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/user', methods=['PUT'])
@token_required
def update_user(payload):
    """Update user profile"""
    try:
        data = request.get_json()
        user_id = ObjectId(payload['user_id'])
        
        # Build update dict
        update_data = {
            'updated_at': datetime.utcnow()
        }
        
        # Only allow updating specific fields
        allowed_fields = ['name', 'mobile', 'residential_area', 'latitude', 'longitude', 'preferred_language']
        for field in allowed_fields:
            if field in data:
                update_data[field] = data[field]
        
        # Update user
        result = mongo.db.users.update_one(
            {'_id': user_id},
            {'$set': update_data}
        )
        
        if result.modified_count == 0:
            return jsonify({'error': 'No changes made'}), 400
        
        # Get updated user
        user = mongo.db.users.find_one({'_id': user_id})
        
        return jsonify({
            'message': 'User updated successfully',
            'user': {
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'mobile': user['mobile'],
                'residential_area': user['residential_area'],
                'preferred_language': user['preferred_language']
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/user/rides', methods=['GET'])
@token_required
def get_user_rides(payload):
    """Get user's ride history"""
    try:
        user_id = ObjectId(payload['user_id'])
        
        rides = list(mongo.db.rides.find({'user_id': user_id}).sort('created_at', -1).limit(20))
        
        # Convert ObjectId to string
        for ride in rides:
            ride['_id'] = str(ride['_id'])
            ride['user_id'] = str(ride['user_id'])
            ride['created_at'] = ride['created_at'].isoformat() if 'created_at' in ride else None
        
        return jsonify({'rides': rides}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/user/stats', methods=['GET'])
@token_required
def get_user_stats(payload):
    """Get user statistics"""
    try:
        user_id = ObjectId(payload['user_id'])
        
        # Get rides
        rides = list(mongo.db.rides.find({'user_id': user_id}))
        
        # Calculate stats
        total_rides = len(rides)
        total_co2_saved = sum(ride.get('co2_saved', 0) for ride in rides)
        total_distance = sum(ride.get('distance', 0) for ride in rides)
        total_money_saved = sum(ride.get('money_saved', 0) for ride in rides)
        
        return jsonify({
            'stats': {
                'total_rides': total_rides,
                'total_co2_saved': round(total_co2_saved, 2),
                'total_distance': round(total_distance, 2),
                'total_money_saved': round(total_money_saved, 2),
                'avg_savings_per_ride': round(total_money_saved / total_rides, 2) if total_rides > 0 else 0
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
