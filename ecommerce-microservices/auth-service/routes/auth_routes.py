from flask import Blueprint, request, jsonify
from services.auth_service import login_user, logout_user, register_user

auth_bp = Blueprint('auth', __name__, url_prefix='/auth')

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    return login_user(data)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json(silent=True) or {}
    return register_user(data)

@auth_bp.route('/logout', methods=['POST'])
def logout():
    return logout_user()
