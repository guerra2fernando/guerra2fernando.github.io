"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";

import type { DocentData } from "@/components/docent-content";

type Status = "idle" | "loading" | "error";

const SESSION_KEY = "docent_unlock";

function decodeBase64(value: string) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

async function decryptPayload(password: string): Promise<DocentData> {
  const response = await fetch("/docent/content.enc.json", { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Missing encrypted payload");
  }

  const payload = (await response.json()) as {
    salt: string;
    iv: string;
    ciphertext: string;
  };

  const salt = decodeBase64(payload.salt);
  const iv = decodeBase64(payload.iv);
  const ciphertext = decodeBase64(payload.ciphertext);
  const encoder = new TextEncoder();

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );

  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 210000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);

  return JSON.parse(new TextDecoder().decode(plaintext)) as DocentData;
}

export function DocentUnlock({
  children,
}: {
  children: (data: DocentData) => ReactNode;
}) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<DocentData | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);

    if (!stored) return;

    let cancelled = false;
    setStatus("loading");

    decryptPayload(stored)
      .then((next) => {
        if (cancelled) return;
        setData(next);
        setStatus("idle");
      })
      .catch(() => {
        if (cancelled) return;
        sessionStorage.removeItem(SESSION_KEY);
        setStatus("idle");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!password.trim()) return;

    setStatus("loading");

    try {
      const next = await decryptPayload(password);
      sessionStorage.setItem(SESSION_KEY, password);
      setData(next);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  if (data) {
    return (
      <div>
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] py-4">
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-acid">
              <Lock className="h-3 w-3" /> Unlocked · private
            </span>
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem(SESSION_KEY);
                setData(null);
                setPassword("");
                setStatus("idle");
              }}
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-bone-muted transition-colors hover:text-acid"
            >
              Lock
            </button>
          </div>
        </div>

        {children(data)}
      </div>
    );
  }

  return (
    <div className="container-page pb-24 md:pb-32">
      <div className="mx-auto max-w-xl rounded-3xl border border-white/[0.08] bg-card p-7 md:p-9">
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
          <Lock className="h-3 w-3" /> Private
        </div>

        <h2 className="display mt-4 text-3xl text-bone">Enter the password.</h2>

        <p className="mt-3 text-sm leading-relaxed text-bone-muted">
          This page is unlisted. The link is not enough on its own. The content is
          encrypted, not just hidden.
        </p>

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Password"
            autoComplete="current-password"
            aria-label="Password"
            className="h-11 w-full rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-bone placeholder:text-bone-muted/50 focus:border-acid/40 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-acid px-5 text-sm font-medium text-ink transition-colors hover:bg-acid-soft disabled:opacity-60"
          >
            {status === "loading" ? "Opening..." : "Open"}
          </button>
        </form>

        {status === "error" ? (
          <p className="mt-3 text-sm text-ember">Wrong password. Try again.</p>
        ) : null}

        <p className="mt-5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.08em] text-bone-muted/50">
          Project D is a placeholder. Nothing here assumes the name, the framework,
          or the product is public.
        </p>
      </div>
    </div>
  );
}
