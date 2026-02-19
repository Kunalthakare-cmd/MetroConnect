import random
import string
from datetime import datetime, timedelta
from flask_mail import Message
from flask import current_app
import jwt
import bcrypt

def generate_otp():
    """Generate a 6-digit OTP"""
    return ''.join(random.choices(string.digits, k=6))

def send_otp_email(email, otp):
    """Send OTP via email"""
    try:
        from flask_mail import Message
        from flask import current_app
        
        msg = Message(
            subject='MetroSathi - Your OTP Code 🚇',
            recipients=[email],
            html=f'''
            <html>
                <body style="font-family: Arial, sans-serif; background: linear-gradient(135deg, #6A1B9A 0%, #F57C00 100%); padding: 20px;">
                    <div style="max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 16px; text-align: center;">
                        <h1 style="color: #6A1B9A; margin-bottom: 20px;">🚇 MetroSathi</h1>
                        <p style="color: #333; font-size: 16px; margin-bottom: 30px;">Your One-Time Password (OTP) is:</p>
                        <div style="background: linear-gradient(135deg, #6A1B9A 0%, #F57C00 100%); color: white; padding: 20px; border-radius: 10px; margin: 30px 0;">
                            <h2 style="margin: 0; letter-spacing: 5px; font-size: 32px;">{otp}</h2>
                        </div>
                        <p style="color: #999; font-size: 14px; margin: 20px 0;">This OTP will expire in 10 minutes.</p>
                        <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
                        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
                        <p style="color: #999; font-size: 12px;">Made with ❤️ for Pune</p>
                    </div>
                </body>
            </html>
            '''
        )
        current_app.extensions['mail'].send(msg)
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False

def hash_password(password):
    """Hash password using bcrypt"""
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password, hashed):
    """Verify password against hash"""
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def generate_token(user_id, email):
    """Generate JWT token"""
    payload = {
        'user_id': str(user_id),
        'email': email,
        'exp': datetime.utcnow() + current_app.config.get('JWT_ACCESS_TOKEN_EXPIRES', timedelta(days=30))
    }
    return jwt.encode(payload, current_app.config['JWT_SECRET_KEY'], algorithm='HS256')

def verify_token(token):
    """Verify JWT token"""
    try:
        payload = jwt.decode(token, current_app.config['JWT_SECRET_KEY'], algorithms=['HS256'])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None
