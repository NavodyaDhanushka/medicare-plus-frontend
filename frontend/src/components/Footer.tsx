export function Footer() {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold text-ink">
              MediCare<span className="text-teal"> Plus</span>
            </p>
            <p className="mt-1 text-sm text-ink/55">
              Accessible, connected healthcare.
            </p>
          </div>
          <p className="text-xs text-ink/45">
            © {new Date().getFullYear()} MediCare Plus. Demo project for
            academic coursework.
          </p>
        </div>
      </div>
    </footer>
  );
}
