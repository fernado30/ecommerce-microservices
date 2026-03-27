from flask import jsonify
from datetime import datetime, timedelta
from config import Config
from db import get_db_connection
import jwt


def login_user(data):
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("SELECT id, username, password, role FROM users WHERE username=%s", (username,))
    user = cur.fetchone()
    cur.close()
    conn.close()

    if user and user['password'] == password:
        role = user.get('role') or 'customer'
        user_id = user['id']
        token = jwt.encode(
            {'user': username, 'role': role, 'user_id': user_id, 'exp': datetime.utcnow() + timedelta(hours=1)},
            Config.SECRET_KEY,
            algorithm='HS256'
        )
        return jsonify({'token': token, 'role': role, 'username': username, 'user_id': user_id})

    return jsonify({'error': 'Usuario o contraseña incorrectos'}), 401


def register_user(data):
    username = data.get('username', '').strip()
    email    = data.get('email', '').strip()
    password = data.get('password', '').strip()

    if not username or not email or not password:
        return jsonify({'error': 'Todos los campos son requeridos'}), 400

    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT id FROM users WHERE username=%s OR email=%s", (username, email))
    existing = cur.fetchone()
    if existing:
        cur.close()
        conn.close()
        return jsonify({'error': 'El usuario o correo ya está registrado'}), 409

    cur.execute(
        "INSERT INTO users (username, email, password) VALUES (%s, %s, %s)",
        (username, email, password)
    )
    conn.commit()
    user_id = cur.lastrowid
    cur.close()
    conn.close()

    token = jwt.encode(
        {'user': username, 'role': 'customer', 'user_id': user_id, 'exp': datetime.utcnow() + timedelta(hours=1)},
        Config.SECRET_KEY,
        algorithm='HS256'
    )
    return jsonify({'token': token, 'role': 'customer', 'username': username, 'user_id': user_id}), 201


def logout_user():
    return jsonify({'message': 'Logged out'})
