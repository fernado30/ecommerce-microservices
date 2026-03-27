from flask import Blueprint, request, jsonify
from services.cart_service import get_cart, add_to_cart, remove_from_cart

cart_bp = Blueprint('cart', __name__, url_prefix='/cart')

@cart_bp.route('', methods=['GET'])
def get_all():
    user_id = request.args.get('user_id')
    return get_cart(user_id)

@cart_bp.route('', methods=['POST'])
def add():
    data = request.get_json()
    return add_to_cart(data)

@cart_bp.route('/<int:item_id>', methods=['DELETE'])
def remove(item_id):
    return remove_from_cart(item_id)