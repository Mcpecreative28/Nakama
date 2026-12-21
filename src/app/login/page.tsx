"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { ArrowLeft, Github, Globe, ShieldCheck } from "lucide-react";

type ProviderName = "google" | "github";

export default function LoginPage() {
  const [pending, setPending] = useState<ProviderName | null>(null);
  const [error, setError] = useState("");

  async function continueWith(provider: ProviderName) {
    setPending(provider);
    setError("");

    try {
      await signIn(provider, { redirectTo: "/" });
    } catch {
      setError("Login belum dapat diproses. Periksa konfigurasi OAuth atau coba lagi.");
      setPending(null);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-[420px]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
          <ArrowLeft size={16} /> Kembali ke Nakama
        </Link>

        <section className="mt-10 rounded-lg border border-border bg-surface p-6 sm:p-8">
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-[-0.09em]">NAKAMA</span>
              <span className="mt-1 size-1.5 rounded-full bg-accent" />
            </div>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Your account</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.05em]">Masuk ke Nakama.</h1>
            <p className="mt-3 text-sm leading-6 text-muted">Simpan progres membaca dan menonton, kelola koleksi, dan bergabung dengan komunitas.</p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => continueWith("google")}
              disabled={pending !== null}
              className="flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Globe size={18} />
              {pending === "google" ? "Menghubungkan..." : "Lanjutkan dengan Google"}
            </button>
            <button
              type="button"
              onClick={() => continueWith("github")}
              disabled={pending !== null}
              className="flex min-h-12 w-full items-center justify-center gap-3 rounded-md border border-border px-4 text-sm font-semibold transition-colors hover:bg-surface-raised disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Github size={18} />
              {pending === "github" ? "Menghubungkan..." : "Lanjutkan dengan GitHub"}
            </button>
          </div>

          {error && <p role="alert" className="mt-4 rounded-md border border-red-900/70 bg-red-950/30 p-3 text-sm text-red-300">{error}</p>}

          <div className="mt-7 flex items-start gap-3 border-t border-border pt-5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-xs leading-5 text-muted">Login menggunakan penyedia identitas resmi. Nakama tidak meminta atau menyimpan kata sandi akun Google maupun GitHub kamu.</p>
          </div>
        </section>
        <p className="mt-5 text-center text-xs leading-5 text-muted">Dengan melanjutkan, kamu menyetujui ketentuan layanan dan kebijakan privasi Nakama.</p>
      </div>
    </main>
  );
}
