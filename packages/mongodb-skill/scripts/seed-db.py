#!/usr/bin/env python3
"""Seed MongoDB with development data.

Usage: python3 scripts/seed-db.py
"""

import bcrypt
from datetime import datetime, timedelta
import json

def seed(mongo_uri: str = None):
    from pymongo import MongoClient
    
    if mongo_uri:
        client = MongoClient(mongo_uri)
    else:
        client = MongoClient('mongodb://localhost:27017')
    
    db = client.get_database()
    
    # Create demo user
    hashed_password = bcrypt.hashpw(b'demo123456', bcrypt.gensalt()).decode()
    
    demo_user = {
        'username': 'demo',
        'email': 'demo@example.com',
        'password': hashed_password,
        'name': 'Demo User',
        'plan': 'free',
        'aiGenerationsUsed': 0,
        'createdAt': datetime.now(),
        'updatedAt': datetime.now(),
    }
    
    try:
        db.users.insert_one(demo_user)
        print("Created demo user (username: demo, password: demo123456)")
    except Exception as e:
        if 'duplicate' in str(e).lower():
            print("Demo user already exists")
        else:
            print(f"Error: {e}")
    
    # Create demo project
    demo_scene = {
        'nodes': [],
        'sections': [
            {
                'id': 'hero-1',
                'type': 'hero',
                'label': 'Hero Section',
                'heading': 'Welcome to 3D Forge',
                'subtitle': 'Build stunning 3D websites with AI',
                'cta': {'text': 'Get Started', 'url': '/login'},
                'backgroundType': 'particles',
                'nodes': [],
                'animations': [{'type': 'fadeInUp', 'duration': 0.9}],
            }
        ],
        'settings': {
            'background': '#000000',
            'environment': 'studio',
            'postProcessing': ['bloom', 'toneMapping'],
        },
    }
    
    demo_project = {
        'userId': None,  # Will need actual user ID
        'title': 'My First 3D Site',
        'sceneConfig': json.dumps(demo_scene),
        'createdAt': datetime.now(),
        'updatedAt': datetime.now(),
    }
    
    print("Seed data ready! Login with username: demo, password: demo123456")
    client.close()

if __name__ == '__main__':
    import sys
    mongo_uri = sys.argv[1] if len(sys.argv) > 1 else None
    seed(mongo_uri)
