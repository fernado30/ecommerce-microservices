from flask import Flask
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

from routes.cart_routes import cart_bp
app.register_blueprint(cart_bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)