from flask import Flask
from config import Config
import os

app = Flask(__name__)
app.config.from_object(Config)
app.config['UPLOAD_FOLDER'] = '/app/uploads'
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5 MB max

os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def run_migrations():
    from db import get_db_connection
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        try:
            cur.execute("ALTER TABLE products ADD COLUMN image_url VARCHAR(500) DEFAULT NULL")
            conn.commit()
            print("[MIGRATION] Columna image_url creada en products")
        except Exception as col_err:
            if '1060' in str(col_err):
                print("[MIGRATION] image_url ya existe, OK")
            else:
                print(f"[MIGRATION] Warning: {col_err}")
        try:
            cur.execute("ALTER TABLE products ADD COLUMN description TEXT DEFAULT NULL")
            conn.commit()
            print("[MIGRATION] Columna description creada en products")
        except Exception as col_err:
            if '1060' in str(col_err):
                print("[MIGRATION] description ya existe, OK")
            else:
                print(f"[MIGRATION] Warning: {col_err}")
        cur.close()
        conn.close()
    except Exception as e:
        print(f"[MIGRATION] Error: {e}")

run_migrations()

from routes.product_routes import product_bp
app.register_blueprint(product_bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
