from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import json

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Microservices URLs
SERVICES = {
    'auth': 'http://auth-service:5000',
    'categories': 'http://category-service:5000',
    'products': 'http://product-service:5000',
    'cart': 'http://cart-service:5000',
    'orders': 'http://order-service:5000',
}

@app.route('/')
def hello():
    return jsonify({
        'message': 'API Gateway Online',
        'endpoints': {
            'auth': '/auth/login (POST)',
            'categories': '/categories (GET/POST)',
            'products': '/products (GET/POST)',
            'cart': '/cart (GET/POST)',
            'orders': '/orders (GET/POST)'
        }
    })

@app.route('/categories', defaults={'path': ''}, methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
@app.route('/categories/<path:path>', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def categories_proxy(path):
    try:
        url = f"{SERVICES['categories']}/categories/{path}" if path else f"{SERVICES['categories']}/categories"
        print(f"[LOG] Proxying to: {url}")
        return _forward_request(url)
    except Exception as e:
        print(f"[ERROR] {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


@app.route('/products', defaults={'path': ''}, methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
@app.route('/products/<path:path>', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def products_proxy(path):
    try:
        url = f"{SERVICES['products']}/products/{path}" if path else f"{SERVICES['products']}/products"
        print(f"[LOG] Proxying to: {url}")
        return _forward_request(url)
    except Exception as e:
        print(f"[ERROR] {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/auth', defaults={'path': ''}, methods=['GET', 'POST', 'PUT', 'DELETE'])
@app.route('/auth/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
def auth_proxy(path):
    try:
        url = f"{SERVICES['auth']}/auth/{path}" if path else f"{SERVICES['auth']}/auth"
        return _forward_request(url)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def _forward_request(target_url):
    method = request.method
    # Excluir content-type para que requests lo fije solo (especialmente en multipart)
    headers = {k: v for k, v in request.headers.items()
               if k.lower() not in ['host', 'content-length', 'connection', 'content-type']}
    params = request.args.to_dict(flat=True)

    if request.files:
        # Reenviar archivos (multipart/form-data)
        files = {
            key: (f.filename, f.stream, f.content_type)
            for key, f in request.files.items()
        }
        response = requests.request(method=method, url=target_url,
                                    headers=headers, params=params, files=files)
    else:
        data = request.get_json(silent=True)
        response = requests.request(method=method, url=target_url,
                                    headers=headers, params=params, json=data)

    try:
        payload = response.json()
    except ValueError:
        payload = response.text

    return (payload, response.status_code)


@app.route('/cart', defaults={'path': ''}, methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
@app.route('/cart/<path:path>', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def cart_proxy(path):
    try:
        url = f"{SERVICES['cart']}/cart/{path}" if path else f"{SERVICES['cart']}/cart"
        return _forward_request(url)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/orders', defaults={'path': ''}, methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
@app.route('/orders/<path:path>', methods=['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
def orders_proxy(path):
    try:
        url = f"{SERVICES['orders']}/orders/{path}" if path else f"{SERVICES['orders']}/orders"
        return _forward_request(url)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)