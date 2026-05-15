export default function Footer() {
  return (
    <footer className="border-t bg-zinc-50 py-12 dark:bg-zinc-900">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} MODE SHOP. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
