"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
export default function AuthForm({ register = false }: { register?: boolean }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <div className="auth-shell">
      <section className="auth-story">
        <span className="eyebrow">TECNOLOGÍA QUE VA CONTIGO</span>
        <h1>
          Conecta con
          <br />
          tu siguiente
          <br />
          <em>gran idea.</em>
        </h1>
        <p>
          Un espacio para descubrir las herramientas que transforman tu forma de
          crear, trabajar y disfrutar.
        </p>
        <div className="auth-caption">
          <Icon name="spark" />
          Curado para tu próximo nivel.
        </div>
      </section>
      <section className="auth-form">
        <span className="eyebrow dark">BIENVENIDO A NEXO</span>
        <h2>{register ? "Crea tu cuenta." : "Qué bueno verte."}</h2>
        <p>
          {register
            ? "El primer paso hacia tu próximo descubrimiento."
            : "Inicia sesión y encuentra lo que sigue para ti."}
        </p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError("");
            const form = new FormData(e.currentTarget);
            try {
              const response = await fetch(
                `/api/auth/${register ? "register" : "login"}`,
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(Object.fromEntries(form)),
                },
              );
              const data = await response.json();
              if (!response.ok) throw new Error(data.message);
              const next = new URLSearchParams(window.location.search).get(
                "next",
              );
              window.location.href =
                next && /^\/(?!\/)/.test(next) ? next : "/";
            } catch (err) {
              setError(
                err instanceof Error ? err.message : "No se pudo conectar.",
              );
              setBusy(false);
            }
          }}
        >
          {register && (
            <>
              <label htmlFor="auth-name">Tu nombre</label>
              <input
                id="auth-name"
                name="nombre"
                required
                maxLength={100}
                autoComplete="name"
                placeholder="¿Cómo te llamas?"
              />
            </>
          )}
          <label htmlFor="auth-email">Correo electrónico</label>
          <input
            id="auth-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="nombre@correo.com"
          />
          <label htmlFor="auth-password">Contraseña</label>
          <input
            id="auth-password"
            name="password"
            type="password"
            required
            minLength={register ? 10 : 1}
            maxLength={72}
            autoComplete={register ? "new-password" : "current-password"}
            placeholder={
              register ? "Al menos 10 caracteres" : "Ingresa tu contraseña"
            }
          />
          {error && (
            <div className="notice error" role="alert">
              {error}
            </div>
          )}
          <button className="button full" disabled={busy}>
            {busy
              ? "Un momento…"
              : register
                ? "Crear mi cuenta"
                : "Iniciar sesión"}
          </button>
        </form>
        <p className="auth-switch">
          {register ? "¿Ya tienes una cuenta?" : "¿Primera vez por aquí?"}{" "}
          <Link href={register ? "/login" : "/register"}>
            {register ? "Inicia sesión" : "Crea tu cuenta"}
          </Link>
        </p>
        <div className="auth-secure">
          <Icon name="shield" size={16} />
          Tu sesión viaja protegida.
        </div>
      </section>
    </div>
  );
}
