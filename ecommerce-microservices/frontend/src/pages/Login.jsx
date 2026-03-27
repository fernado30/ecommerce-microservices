import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { loginAPI, registerAPI } from "../api/auth";

function Login() {
  const [tab, setTab]           = useState("login"); // "login" | "register"
  const [username, setUsername] = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const { login } = useContext(AuthContext);
  const navigate  = useNavigate();

  const resetFields = () => {
    setUsername(""); setEmail(""); setPassword(""); setConfirm(""); setError("");
  };

  const switchTab = (t) => { setTab(t); resetFields(); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginAPI({ username, password });
      login(res.data.token, res.data.role, res.data.username, res.data.user_id);
      navigate(res.data.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.error || "Usuario o contraseña incorrectos");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const res = await registerAPI({ username, email, password });
      login(res.data.token, res.data.role, res.data.username, res.data.user_id);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "No se pudo completar el registro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <span className="login-icon">{tab === "login" ? "🔐" : "👤"}</span>

        {/* Tabs */}
        <div className="auth-tabs">
          <button
            className={`auth-tab${tab === "login" ? " active" : ""}`}
            onClick={() => switchTab("login")}
            type="button"
          >
            Iniciar sesión
          </button>
          <button
            className={`auth-tab${tab === "register" ? " active" : ""}`}
            onClick={() => switchTab("register")}
            type="button"
          >
            Registrarse
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {tab === "login" ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Usuario</label>
              <input
                className="form-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu usuario"
                autoComplete="username"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-login" disabled={loading}>
              {loading ? "Ingresando..." : "Iniciar sesión"}
            </button>
            <p className="auth-switch">
              ¿No tienes cuenta?{" "}
              <button type="button" className="link-btn" onClick={() => switchTab("register")}>
                Regístrate aquí
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label">Usuario</label>
              <input
                className="form-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Elige un nombre de usuario"
                autoComplete="username"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input
                className="form-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Crea una contraseña"
                autoComplete="new-password"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmar contraseña</label>
              <input
                className="form-input"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repite tu contraseña"
                autoComplete="new-password"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-login" disabled={loading}>
              {loading ? "Registrando..." : "Crear cuenta"}
            </button>
            <p className="auth-switch">
              ¿Ya tienes cuenta?{" "}
              <button type="button" className="link-btn" onClick={() => switchTab("login")}>
                Inicia sesión
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
