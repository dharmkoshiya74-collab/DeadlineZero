"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { LoaderCircle, ShieldCheck } from "lucide-react";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Verifying your email address...");

  useEffect(() => {
    let active = true;

    async function verifyAccount() {
      try {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");
        const authError =
          params.get("error_description") || params.get("error");

        if (authError) {
          throw new Error(authError);
        }

        if (code) {
          const { error } =
            await supabase.auth.exchangeCodeForSession(code);

          if (error) throw error;
        }

        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!data.session) {
          throw new Error(
            "This confirmation link is invalid or expired. Please request a new confirmation email."
          );
        }

        const { error: signOutError } =
          await supabase.auth.signOut();

        if (signOutError) throw signOutError;

        if (active) {
          router.replace("/auth/confirmed");
          router.refresh();
        }
      } catch (error) {
        if (active) {
          setMessage(
            error instanceof Error
              ? error.message
              : "We could not verify your account. Please try again."
          );
        }
      }
    }

    void verifyAccount();

    return () => {
      active = false;
    };
  }, [router]);

  const failed =
    message !== "Verifying your email address...";

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f7f8fc] px-5">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-indigo-100/40">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          {failed ? (
            <ShieldCheck size={32} />
          ) : (
            <LoaderCircle size={32} className="animate-spin" />
          )}
        </div>

        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
          DeadlineZero
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          {failed ? "Verification needs attention" : "Confirming your account"}
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-600">
          {message}
        </p>

        {failed && (
          <a
            href="/login"
            className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Return to Login
          </a>
        )}
      </section>
    </main>
  );
}
