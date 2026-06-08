"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple credential check — replace with real auth when available
    if (username === "admin" && password === "admin") {
      localStorage.setItem("mardre_auth", "true");
      router.push("/sistema");
    } else {
      setError("Usuário ou senha incorretos.");
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ backgroundColor: "var(--color-gray-light)" }}
    >
      <div
        className="w-full max-w-sm rounded-xl shadow-lg overflow-hidden"
        style={{ backgroundColor: "#ffffff" }}
      >
        {/* Header strip */}
        <div
          className="w-full py-6 flex flex-col items-center gap-4"
          style={{ backgroundColor: "var(--color-primary-black)" }}
        >
          <Image
            src="/img/logo-nova.jpeg"
            alt="Mardré Solutions"
            width={72}
            height={72}
            priority
            style={{ objectFit: "contain", borderRadius: "8px" }}
          />
          <div className="text-center">
            <p className="font-black text-xl tracking-wide text-white">
              MARDRÉ{" "}
              <span style={{ color: "var(--color-primary-yellow)" }}>
                SOLUTIONS
              </span>
            </p>
            <p className="text-xs mt-1" style={{ color: "#888888" }}>
              Módulo Autônomo de Reconhecimento e Distribuição Robotizada
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <label
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#555555" }}
              htmlFor="username"
            >
              Usuário
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 rounded border text-sm outline-none transition-all"
              style={{
                borderColor: "var(--color-gray-medium)",
                color: "var(--color-primary-black)",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor =
                  "var(--color-primary-yellow)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor =
                  "var(--color-gray-medium)")
              }
              placeholder="Digite seu usuário"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#555555" }}
              htmlFor="password"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded border text-sm outline-none transition-all"
              style={{
                borderColor: "var(--color-gray-medium)",
                color: "var(--color-primary-black)",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor =
                  "var(--color-primary-yellow)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor =
                  "var(--color-gray-medium)")
              }
              placeholder="Digite sua senha"
            />
          </div>

          {error && (
            <p
              className="text-sm text-center font-medium"
              style={{ color: "#cc0000" }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200 mt-1"
            style={{
              backgroundColor: loading
                ? "var(--color-gray-medium)"
                : "var(--color-primary-yellow)",
              color: "var(--color-primary-black)",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}


