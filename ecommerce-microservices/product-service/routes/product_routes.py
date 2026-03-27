from flask import Blueprint, request, jsonify
from services.product_service import (
    get_products, create_product, delete_product,
    update_product_sale, update_product_image, update_product_description,
    update_product_name, update_product_category
)

product_bp = Blueprint('product', __name__, url_prefix='/products')


@product_bp.route('', methods=['GET'])
def get_all():
    return get_products()


@product_bp.route('', methods=['POST'])
def create():
    data = request.get_json()
    return create_product(data)


@product_bp.route('/<int:product_id>', methods=['DELETE'])
def delete(product_id):
    return delete_product(product_id)


@product_bp.route('/<int:product_id>/sale', methods=['PUT'])
def update_sale(product_id):
    data = request.get_json()
    return update_product_sale(product_id, data)


@product_bp.route('/<int:product_id>/image', methods=['PUT'])
def set_image_url(product_id):
    data = request.get_json()
    image_url = data.get('image_url', '').strip()
    return update_product_image(product_id, image_url if image_url else None)


@product_bp.route('/<int:product_id>/category', methods=['PUT'])
def set_category(product_id):
    data = request.get_json(silent=True) or {}
    category_id = data.get('category_id')
    if not category_id:
        return jsonify({'error': 'category_id requerido'}), 400
    return update_product_category(product_id, int(category_id))


@product_bp.route('/<int:product_id>/name', methods=['PUT'])
def set_name(product_id):
    data = request.get_json(silent=True) or {}
    name = (data.get('name') or '').strip()
    if not name:
        return jsonify({'error': 'El nombre no puede estar vacío'}), 400
    return update_product_name(product_id, name)


@product_bp.route('/<int:product_id>/description', methods=['PUT'])
def set_description(product_id):
    data = request.get_json()
    description = (data.get('description') or '').strip()
    return update_product_description(product_id, description if description else None)
