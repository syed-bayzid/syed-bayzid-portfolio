import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "@/data/seed";
import SocialIcons from "./SocialIcons";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-soft via-white to-white pt-28 pb-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" /> Open to work · Junior roles & internships
          </span>

          <p className="mt-6 text-lg font-medium text-body">Hi there, I&apos;m</p>
          <h1 className="mt-1 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-semibold text-brand sm:text-2xl">{profile.title}</p>
          <p className="mt-5 max-w-lg text-base leading-relaxed">{profile.tagline}</p>

          <p className="mt-4 flex items-center gap-1.5 text-sm text-body">
            <MapPin size={16} className="text-accent" /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
            >
              <Download size={18} /> Get Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
            >
              Hire Me <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-8">
            <SocialIcons />
          </div>
        </div>

        <div className="relative mx-auto w-[85%] max-w-sm md:w-full">
          <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-3xl bg-gradient-to-br from-brand to-accent" />
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-xl">
            <Image
              src="/profile.png"
              alt="Syed Bayzid"
              width={400}
              height={600}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-3 sm:-left-6 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg">
            <p className="text-xs text-body">Main stack</p>
            <p className="font-display text-sm font-bold text-ink">MongoDB · Express · React · Node</p>
          </div>
        </div>
      </div>

      {/* Stats use TUPLES: [value, suffix, label] */}
      <div className="relative mx-auto mt-20 grid max-w-4xl grid-cols-3 gap-4 px-5">
        {stats.map(([value, suffix, label]) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-3 text-center shadow-sm sm:p-5">
            <p className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {value}
              <span className="text-brand">{suffix}</span>
            </p>
            <p className="mt-1 text-xs font-medium sm:text-sm">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
