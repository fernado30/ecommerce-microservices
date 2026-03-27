from flask import jsonify
from models.order import Order
from db import get_db_connection


def get_orders(user_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT id, user_id, total, status FROM orders WHERE user_id=%s', (user_id,))
    orders_rows = cur.fetchall()

    orders = []
    for o in orders_rows:
        cur.execute('SELECT product_id, quantity, price FROM order_items WHERE order_id=%s', (o['id'],))
        items_rows = cur.fetchall()
        items = [{'product_id': i['product_id'], 'quantity': i['quantity'], 'price': float(i['price'])} for i in items_rows]
        orders.append({
            'id': o['id'],
            'user_id': o['user_id'],
            'items': items,
            'total': float(o['total']),
            'status': o['status'] or 'pendiente'
        })

    cur.close()
    conn.close()
    return jsonify(orders)


def get_all_orders():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('''
        SELECT o.id, o.user_id, o.total, o.status,
               COALESCE(u.username, CONCAT('usuario #', o.user_id)) AS username
        FROM orders o
        LEFT JOIN users u ON o.user_id = u.id
    ''')
    orders_rows = cur.fetchall()

    orders = []
    for o in orders_rows:
        cur.execute('SELECT product_id, quantity, price FROM order_items WHERE order_id=%s', (o['id'],))
        items_rows = cur.fetchall()
        items = [{'product_id': i['product_id'], 'quantity': i['quantity'], 'price': float(i['price'])} for i in items_rows]
        orders.append({
            'id': o['id'],
            'user_id': o['user_id'],
            'username': o['username'],
            'items': items,
            'total': float(o['total']),
            'status': o['status'] or 'pendiente'
        })

    cur.close()
    conn.close()
    return jsonify(orders)


def create_order(data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute(
        'INSERT INTO orders (user_id, total, status) VALUES (%s, %s, %s)',
        (data['user_id'], data['total'], 'pendiente')
    )
    order_id = cur.lastrowid

    for item in data.get('items', []):
        price = item.get('price', 0)
        cur.execute(
            'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (%s, %s, %s, %s)',
            (order_id, item['product_id'], item['quantity'], price)
        )

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({
        'id': order_id,
        'user_id': data['user_id'],
        'items': data['items'],
        'total': data['total'],
        'status': 'pendiente'
    }), 201


def delete_order(order_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('DELETE FROM order_items WHERE order_id=%s', (order_id,))
    cur.execute('DELETE FROM orders WHERE id=%s', (order_id,))
    conn.commit()
    affected = cur.rowcount
    cur.close()
    conn.close()
    if affected == 0:
        return jsonify({'error': 'Pedido no encontrado'}), 404
    return jsonify({'message': 'Pedido eliminado'})


def update_order_status(order_id, status):
    valid_statuses = ['pendiente', 'preparando', 'enviado', 'entregado', 'cancelado']
    if status not in valid_statuses:
        return jsonify({'error': 'Estado inválido'}), 400

    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE orders SET status=%s WHERE id=%s', (status, order_id))
    conn.commit()
    affected = cur.rowcount
    cur.close()
    conn.close()

    if affected == 0:
        return jsonify({'error': 'Pedido no encontrado'}), 404

    return jsonify({'id': order_id, 'status': status})
