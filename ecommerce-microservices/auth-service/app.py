from flask import Flask
from config import Config
import time

app = Flask(__name__)
app.config.from_object(Config)


def wait_for_db(max_retries=15, delay=3):
    from db import get_db_connection
    for attempt in range(1, max_retries + 1):
        try:
            conn = get_db_connection()
            conn.close()
            print(f"[DB] MySQL listo en el intento {attempt}")
            return True
        except Exception as e:
            print(f"[DB] Esperando MySQL... intento {attempt}/{max_retries}: {e}")
            time.sleep(delay)
    print("[DB] No se pudo conectar a MySQL después de varios intentos")
    return False


def run_migrations():
    from db import get_db_connection
    conn = get_db_connection()
    cur = conn.cursor()

    try:
        cur.execute("ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'customer'")
        conn.commit()
        print("[MIGRATION] Columna role creada en users")
    except Exception as e:
        if '1060' in str(e):
            print("[MIGRATION] Columna role ya existe, OK")
        else:
            print(f"[MIGRATION] Warning: {e}")

    try:
        cur.execute("UPDATE users SET role='admin' WHERE username='admin'")
        conn.commit()
        print("[MIGRATION] Rol admin asignado")
    except Exception as e:
        print(f"[MIGRATION] Warning al asignar rol admin: {e}")

    try:
        cur.execute(
            "INSERT INTO users (username, email, password, role) "
            "VALUES ('admin','admin@shoptech.com','admin','admin')"
        )
        conn.commit()
        print("[MIGRATION] Usuario admin creado")
    except Exception as e:
        if '1062' in str(e):
            print("[MIGRATION] Usuario admin ya existe, OK")
        else:
            print(f"[MIGRATION] Warning: {e}")

    cur.close()
    conn.close()


# Esperar a que MySQL esté disponible antes de migrar
if wait_for_db():
    run_migrations()

from routes.auth_routes import auth_bp
app.register_blueprint(auth_bp)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
