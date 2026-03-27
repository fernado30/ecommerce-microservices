from flask import Flask
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

from routes.category_routes import category_bp
app.register_blueprint(category_bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)