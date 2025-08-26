import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-foreground/70">© {new Date().getFullYear()} Fayaz Ahamed. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="https://github.com/yourhandle" className="hover:opacity-80" target="_blank" rel="noreferrer">GitHub</Link>
          <Link href="https://www.linkedin.com/in/fayaz-ahamed-72019a334/" className="hover:opacity-80" target="_blank" rel="noreferrer">LinkedIn</Link>
          <Link href="#contact" className="hover:opacity-80">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
