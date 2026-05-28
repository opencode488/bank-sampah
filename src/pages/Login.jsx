import { useState } from "react";
import { Lock, LogIn, Recycle, UserRound } from "lucide-react";

import { demoUsers } from "../data/auth";

const roleOptions = [
  { label: "Pengelola", value: "pengelola" },
  { label: "Warga", value: "warga" },
];

export default function Login({ onLogin }) {
  const [form, setForm] = useState({
    role: "pengelola",
    username: "pengelola",
    password: "admin123",
  });
  const [error, setError] = useState("");

  function handleRoleChange(role) {
    setForm({
      role,
      username: role === "pengelola" ? "pengelola" : "warga",
      password: role === "pengelola" ? "admin123" : "warga123",
    });
    setError("");
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const user = demoUsers.find(
      (item) =>
        item.role === form.role &&
        item.username === form.username &&
        item.password === form.password,
    );

    if (!user) {
      setError("Username atau password tidak sesuai.");
      return;
    }

    onLogin(user);
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <div className="login-logo">
            <Recycle size={30} />
          </div>
          <div>
            <p className="eyebrow">Bank Sampah</p>
            <h1>Masuk ke Sistem</h1>
          </div>
        </div>

        <div className="role-switch">
          {roleOptions.map((item) => (
            <button
              className={form.role === item.value ? "active" : ""}
              key={item.value}
              onClick={() => handleRoleChange(item.value)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Username
            <span className="input-icon">
              <UserRound size={18} />
              <input name="username" onChange={handleChange} required value={form.username} />
            </span>
          </label>

          <label>
            Password
            <span className="input-icon">
              <Lock size={18} />
              <input
                name="password"
                onChange={handleChange}
                required
                type="password"
                value={form.password}
              />
            </span>
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <button className="primary-btn login-submit" type="submit">
            <LogIn size={18} />
            Masuk
          </button>
        </form>

        <div className="demo-accounts">
          <strong>Akun demo</strong>
          <span>Pengelola: pengelola / admin123</span>
          <span>Warga: warga / warga123</span>
        </div>
      </section>
    </main>
  );
}
