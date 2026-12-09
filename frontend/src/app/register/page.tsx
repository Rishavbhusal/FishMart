import Link from "next/link";
import AuthCard from "@/components/AuthCard";
import FormField, { inputClass } from "@/components/FormField";

export const metadata = { title: "Create account — FishMart" };

export default function RegisterPage() {
  // UI only for now — registration will call the Express API in the auth phase.
  return (
    <AuthCard title="Create your account" subtitle="Save your address and order fresh fish in seconds.">
      <form className="space-y-4">
        <FormField label="Full name">
          <input required className={inputClass} placeholder="Ram Shrestha" />
        </FormField>
        <FormField label="Phone number">
          <input required type="tel" pattern="9[0-9]{9}" className={inputClass} placeholder="98XXXXXXXX" />
        </FormField>
        <FormField label="Email">
          <input required type="email" className={inputClass} placeholder="you@example.com" />
        </FormField>
        <FormField label="Password">
          <input required type="password" minLength={8} className={inputClass} placeholder="At least 8 characters" />
        </FormField>
        <button className="w-full rounded-md bg-sea px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-sea-dark">
          Create account
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-sea hover:underline">Log in</Link>
      </p>
    </AuthCard>
  );
}
