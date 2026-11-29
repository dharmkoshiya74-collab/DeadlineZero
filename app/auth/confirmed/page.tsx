import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function AccountConfirmedPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f7f8fc] px-5">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-indigo-100/40">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={42} />
        </div>

        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
          DeadlineZero
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          You're verified!
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          Your email address has been confirmed and your DeadlineZero
          account is ready. Sign in to start planning smarter and
          achieving your study goals.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
        >
          Continue to Login
          <ArrowRight size={18} />
        </Link>

        <p className="mt-6 text-xs text-slate-400">
          Your academic mission starts here.
        </p>
      </section>
    </main>
  );
}
