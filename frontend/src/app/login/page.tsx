import Link from "next/link";
import AuthCard from "@/components/AuthCard";
import FormField, { inputClass } from "@/components/FormField";

export const metadata = { title: "Log in — FishMart" };

export default function LoginPage() {
  // UI only for now — login will call the Express API in the auth phase.
  return (
    <AuthCard title="Welcome back" subtitle="Log in to track orders and check out faster.">
      <form className="space-y-4">
        <FormField label="Email or phone">
          <input required className={inputClass} placeholder="you@example.com" />
        </FormField>
        <FormField label="Password">
          <input required type="password" className={inputClass} placeholder="••••••••" />
        </FormField>
        <button className="w-full rounded-md bg-sea px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-sea-dark">
          Log in
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        New to FishMart?{" "}
        <Link href="/register" className="font-medium text-sea hover:underline">Create an account</Link>
      </p>
    </AuthCard>
  );
}
