from flask import jsonify
from models.category import Category
from db import get_db_connection


def get_categories():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT id, name FROM categories')
    rows = cur.fetchall()
    cur.close()
    conn.close()

    categories = [{'id': r['id'], 'name': r['name']} for r in rows]
    return jsonify(categories)


def create_category(data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('INSERT INTO categories (name) VALUES (%s)', (data['name'],))
    conn.commit()
    category_id = cur.lastrowid
    cur.close()
    conn.close()

    return jsonify({'id': category_id, 'name': data['name']})


def update_category(category_id, data):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('UPDATE categories SET name = %s WHERE id = %s', (data['name'], category_id))
    conn.commit()
    affected = cur.rowcount
    cur.close()
    conn.close()

    if affected == 0:
        return jsonify({'error': 'Category not found'}), 404
    return jsonify({'id': category_id, 'name': data['name']})


def delete_category(category_id):
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('DELETE FROM categories WHERE id = %s', (category_id,))
    conn.commit()
    affected = cur.rowcount
    cur.close()
    conn.close()

    if affected == 0:
        return jsonify({'error': 'Category not found'}), 404
    return jsonify({'message': 'Category deleted'})