import { Logo } from "@/components/ui/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 lg:grid-cols-[1fr_440px]">
        <section className="hidden flex-col justify-between px-10 py-10 lg:flex">
          <Logo />
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase text-blue-600">
              Retention Intelligence
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-950">
              Predisez le churn avant qu&apos;il ne devienne une perte.
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              ChurnGuard consolide les signaux clients, explique les risques et
              declenche les actions commerciales au bon moment.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            {["IA explicable", "Alertes critiques", "Kanban retention"].map(
              (item) => (
                <div key={item} className="rounded-lg border bg-white p-4">
                  {item}
                </div>
              )
            )}
          </div>
        </section>
        <section className="flex items-center justify-center px-4 py-10">
          {children}
        </section>
      </div>
    </main>
  );
}
