from flask import Blueprint, request, jsonify
from services.category_service import get_categories, create_category, update_category, delete_category

category_bp = Blueprint('category', __name__, url_prefix='/categories')

@category_bp.route('', methods=['GET'])
def get_all():
    return get_categories()

@category_bp.route('', methods=['POST'])
def create():
    data = request.get_json()
    return create_category(data)

@category_bp.route('/<int:category_id>', methods=['PUT'])
def update(category_id):
    data = request.get_json()
    return update_category(category_id, data)

@category_bp.route('/<int:category_id>', methods=['DELETE'])
def delete(category_id):
    return delete_category(category_id)