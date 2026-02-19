from flask import Blueprint, request, jsonify
from bson import ObjectId
from datetime import datetime, timedelta
from utils.helpers import generate_otp, send_otp_email, hash_password, verify_password, generate_token, verify_token
from db import mongo

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'email', 'mobile', 'password', 'residential_area', 'location_permission']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Check if user already exists
        existing_user = mongo.db.users.find_one({'email': data['email']})
        if existing_user:
            return jsonify({'error': 'Email already registered'}), 409
        
        # Create user document
        user = {
            'name': data['name'],
            'email': data['email'],
            'mobile': data['mobile'],
            'password_hash': hash_password(data['password']),
            'residential_area': data['residential_area'],
            'latitude': data.get('latitude', 0),
            'longitude': data.get('longitude', 0),
            'preferred_language': data.get('preferred_language', 'english'),
            'location_permission': data['location_permission'],
            'is_verified': False,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = mongo.db.users.insert_one(user)
        
        return jsonify({
            'message': 'User registered successfully',
            'user_id': str(result.inserted_id)
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/send-otp', methods=['POST'])
def send_otp():
    """Send OTP to email"""
    try:
        data = request.get_json()
        
        if not data.get('email'):
            return jsonify({'error': 'Email is required'}), 400
        
        email = data['email']
        
        # Generate OTP
        otp = generate_otp()
        
        # Store OTP in database with expiry
        mongo.db.otps.delete_many({'email': email})
        otp_doc = {
            'email': email,
            'otp': otp,
            'expires_at': datetime.utcnow() + timedelta(minutes=10),
            'created_at': datetime.utcnow()
        }
        mongo.db.otps.insert_one(otp_doc)
        
        # Send email
        if send_otp_email(email, otp):
            return jsonify({'message': 'OTP sent successfully'}), 200
        else:
            return jsonify({'error': 'Failed to send OTP'}), 500
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp():
    """Verify OTP and create session"""
    try:
        data = request.get_json()
        
        if not data.get('email') or not data.get('otp'):
            return jsonify({'error': 'Email and OTP are required'}), 400
        
        email = data['email']
        otp = data['otp']
        
        # Find and verify OTP
        otp_doc = mongo.db.otps.find_one({
            'email': email,
            'otp': otp,
            'expires_at': {'$gt': datetime.utcnow()}
        })
        
        if not otp_doc:
            return jsonify({'error': 'Invalid or expired OTP'}), 401
        
        # Delete used OTP
        mongo.db.otps.delete_one({'_id': otp_doc['_id']})
        
        # Find user
        user = mongo.db.users.find_one({'email': email})
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Mark user as verified
        mongo.db.users.update_one(
            {'_id': user['_id']},
            {'$set': {'is_verified': True, 'updated_at': datetime.utcnow()}}
        )
        
        # Generate token
        token = generate_token(user['_id'], user['email'])
        
        return jsonify({
            'message': 'OTP verified successfully',
            'token': token,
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

@auth_bp.route('/login', methods=['POST'])
def login():
    """Login with email and password"""
    try:
        data = request.get_json()
        
        if not data.get('email') or not data.get('password'):
            return jsonify({'error': 'Email and password are required'}), 400
        
        email = data['email']
        password = data['password']
        
        # Find user
        user = mongo.db.users.find_one({'email': email})
        if not user:
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Verify password
        if not verify_password(password, user['password_hash']):
            return jsonify({'error': 'Invalid email or password'}), 401
        
        # Check if verified
        if not user['is_verified']:
            return jsonify({'error': 'Email not verified'}), 402
        
        # Generate token
        token = generate_token(user['_id'], user['email'])
        
        return jsonify({
            'message': 'Login successful',
            'token': token,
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
