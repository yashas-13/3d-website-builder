#!/usr/bin/env python3
"""Migrate from SQLite/Prisma to MongoDB.
Reads the SQLite database and inserts all data into MongoDB.

Usage: python3 scripts/migrate-from-prisma.py [--sqlite path/to/dev.db]
"""

import sqlite3
import json
import sys
import os
from urllib.parse import urlparse

def migrate(sqlite_path: str, mongo_uri: str = None):
    """Migrate data from SQLite to MongoDB."""
    from pymongo import MongoClient
    import bcrypt
    
    # Connect to SQLite
    if not os.path.exists(sqlite_path):
        print(f"SQLite database not found: {sqlite_path}")
        return False
    
    conn = sqlite3.connect(sqlite_path)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    # Connect to MongoDB
    if mongo_uri:
        client = MongoClient(mongo_uri)
    else:
        # Default to local in-memory server
        client = MongoClient('mongodb://localhost:27017')
    
    db = client.get_database()
    
    # Migrate users
    try:
        cursor.execute("SELECT * FROM User")
        users = cursor.fetchall()
        for user in users:
            user_dict = dict(user)
            # Hash password if plain text
            if user_dict.get('password') and not user_dict['password'].startswith('$2b$'):
                user_dict['password'] = bcrypt.hashpw(
                    user_dict['password'].encode(), bcrypt.gensalt()
                ).decode()
            
            db.users.update_one(
                {'email': user_dict['email']},
                {'$set': user_dict},
                upsert=True
            )
        print(f"Migrated {len(users)} users")
    except Exception as e:
        print(f"User migration error: {e}")
    
    # Migrate projects
    try:
        cursor.execute("SELECT * FROM Project")
        projects = cursor.fetchall()
        for project in projects:
            project_dict = dict(project)
            db.projects.insert_one(project_dict)
        print(f"Migrated {len(projects)} projects")
    except Exception as e:
        print(f"Project migration error: {e}")
    
    conn.close()
    client.close()
    print("Migration complete!")
    return True

if __name__ == '__main__':
    sqlite_path = sys.argv[1] if len(sys.argv) > 1 else 'prisma/dev.db'
    mongo_uri = sys.argv[2] if len(sys.argv) > 2 else None
    migrate(sqlite_path, mongo_uri)
