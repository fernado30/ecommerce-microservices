from flask import jsonify
from models.cart import CartItem
from db import get_db_connection


def get_cart(user_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT id, user_id, product_id, quantity FROM carts WHERE user_id=%s', (user_id,))
    rows = cur.fetchall()
    cur.close()
    conn.close()

    cart = [{'id': r['id'], 'user_id': r['user_id'], 'product_id': r['product_id'], 'quantity': r['quantity']} for r in rows]
    return jsonify(cart)


def add_to_cart(data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('INSERT INTO carts (user_id, product_id, quantity) VALUES (%s, %s, %s)',
                (data['user_id'], data['product_id'], data['quantity']))
    conn.commit()
    item_id = cur.lastrowid
    cur.close()
    conn.close()

    return jsonify({'id': item_id, 'user_id': data['user_id'], 'product_id': data['product_id'], 'quantity': data['quantity']})


def remove_from_cart(item_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('DELETE FROM carts WHERE id=%s', (item_id,))
    conn.commit()
    cur.close()
    conn.close()

    return jsonify({'message': 'Item removed'})