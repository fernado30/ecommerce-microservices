from flask import jsonify
from models.product import Product
from db import get_db_connection


def get_products():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT id, name, price, category_id, is_on_sale, discount_percentage, image_url, description FROM products')
    rows = cur.fetchall()
    cur.close()
    conn.close()

    products = [{
        'id': r['id'],
        'name': r['name'],
        'price': float(r['price']),
        'category_id': r['category_id'],
        'is_on_sale': bool(r['is_on_sale']),
        'discount_percentage': r['discount_percentage'],
        'image_url': r['image_url'],
        'description': r['description']
    } for r in rows]
    return jsonify(products)


def create_product(data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        'INSERT INTO products (name, price, category_id, is_on_sale, discount_percentage, description) VALUES (%s, %s, %s, %s, %s, %s)',
        (data['name'], data['price'], data['category_id'],
         data.get('is_on_sale', False), data.get('discount_percentage', 0),
         data.get('description') or None)
    )
    conn.commit()
    product_id = cur.lastrowid
    cur.close()
    conn.close()

    return jsonify({
        'id': product_id,
        'name': data['name'],
        'price': data['price'],
        'category_id': data['category_id'],
        'is_on_sale': data.get('is_on_sale', False),
        'discount_percentage': data.get('discount_percentage', 0),
        'image_url': None,
        'description': data.get('description') or None
    })


def delete_product(product_id):
    conn = get_db_connection()
    cur = conn.cursor()
    # Eliminar referencias en carts y order_items antes de borrar el producto
    cur.execute('DELETE FROM carts WHERE product_id=%s', (product_id,))
    cur.execute('DELETE FROM order_items WHERE product_id=%s', (product_id,))
    cur.execute('DELETE FROM products WHERE id=%s', (product_id,))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Product deleted successfully'})


def update_product_sale(product_id, data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        'UPDATE products SET is_on_sale=%s, discount_percentage=%s WHERE id=%s',
        (data.get('is_on_sale', False), data.get('discount_percentage', 0), product_id)
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Product sale status updated successfully'})


def update_product_image(product_id, image_url):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE products SET image_url=%s WHERE id=%s', (image_url, product_id))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Image updated', 'image_url': image_url})


def update_product_category(product_id, category_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE products SET category_id=%s WHERE id=%s', (category_id, product_id))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Category updated'})


def update_product_name(product_id, name):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE products SET name=%s WHERE id=%s', (name, product_id))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Name updated'})


def update_product_description(product_id, description):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE products SET description=%s WHERE id=%s', (description or None, product_id))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'message': 'Description updated'})
