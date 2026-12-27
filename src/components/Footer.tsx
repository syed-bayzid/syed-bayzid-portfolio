import SocialIcons from "./SocialIcons";

export default function Footer() {
  const year: number = new Date().getFullYear();
  return (
    <footer className="bg-ink py-10 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row">
        <div>
          <p className="font-display text-lg font-extrabold text-white">
            Syed<span className="text-accent">.</span>Bayzid
          </p>
          <p className="mt-1 text-sm">© {year} Syed Bayzid. All rights reserved.</p>
        </div>
        <SocialIcons tone="light" />
      </div>
    </footer>
  );
}
