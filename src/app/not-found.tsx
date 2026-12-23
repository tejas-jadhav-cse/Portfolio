import { PillButton } from "@/components/PillButton";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
      <h1 className="display">Page not found</h1>
      <p className="mt-6 max-w-sm text-muted">The page you were looking for has moved or never existed.</p>
      <div className="mt-10">
        <PillButton href="/">Back to Home</PillButton>
      </div>
    </section>
  );
}
