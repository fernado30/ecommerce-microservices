from flask import Flask
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

def run_migrations():
    from db import get_db_connection
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        # Intenta agregar la columna; si ya existe MySQL lanza error 1060, lo ignoramos
        try:
            cur.execute("ALTER TABLE orders ADD COLUMN status VARCHAR(50) DEFAULT 'pendiente'")
            conn.commit()
            print("[MIGRATION] Columna status creada")
        except Exception as col_err:
            if '1060' in str(col_err):
                print("[MIGRATION] Columna status ya existe, OK")
            else:
                print(f"[MIGRATION] Warning: {col_err}")
        # Rellena filas que tengan status NULL
        cur.execute("UPDATE orders SET status='pendiente' WHERE status IS NULL OR status=''")
        conn.commit()
        cur.close()
        conn.close()
    except Exception as e:
        print(f"[MIGRATION] Error de conexión: {e}")

run_migrations()

from routes.order_routes import order_bp
app.register_blueprint(order_bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
