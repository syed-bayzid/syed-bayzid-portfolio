import { Code2, Layers, Palette, Smartphone } from "lucide-react";
import { Service } from "@/types";
import SectionHeading from "./SectionHeading";

// Map a LITERAL union to a component
const icons: Record<Service["icon"], React.ElementType> = {
  code: Code2,
  layers: Layers,
  palette: Palette,
  smartphone: Smartphone,
};

export default function Services({ services }: { services: Service[] }) {
  return (
    <section id="services" className="bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="What I offer" title="My Services" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <div key={s.id} className="rounded-2xl border border-line bg-white p-6 transition hover:border-brand/40 hover:shadow-lg">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-white">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
