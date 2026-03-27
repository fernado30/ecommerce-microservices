from flask import Blueprint, request, jsonify
from services.order_service import get_orders, create_order, get_all_orders, update_order_status, delete_order

order_bp = Blueprint('order', __name__, url_prefix='/orders')

@order_bp.route('', methods=['GET'])
def get_all():
    user_id = request.args.get('user_id')
    if user_id:
        return get_orders(user_id)
    else:
        return get_all_orders()

@order_bp.route('', methods=['POST'])
def create():
    data = request.get_json()
    return create_order(data)

@order_bp.route('/<int:order_id>', methods=['DELETE'])
def delete(order_id):
    return delete_order(order_id)

@order_bp.route('/<int:order_id>/status', methods=['PUT'])
def update_status(order_id):
    data = request.get_json()
    status = data.get('status')
    if not status:
        return jsonify({'error': 'Campo status requerido'}), 400
    return update_order_status(order_id, status)
