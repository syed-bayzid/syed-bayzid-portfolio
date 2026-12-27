import { Brush, Code2, Trophy } from "lucide-react";
import SectionHeading from "./SectionHeading";

interface Highlight {
  icon: React.ElementType;
  title: string;
  text: string;
}

const highlights: Highlight[] = [
  { icon: Code2, title: "Clean code", text: "Maintainable, readable code with TypeScript and reusable components." },
  { icon: Brush, title: "Creative mind", text: "I paint in my free time — it shapes how I think about UI design." },
  { icon: Trophy, title: "Team player", text: "Cricket taught me focus, balance and working well with a team." },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="About me" title="A developer who values creativity and logic" />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 text-base leading-relaxed lg:col-span-3">
            <p>
              Hello! I&apos;m <span className="font-semibold text-ink">Syed Bayzid</span>, and my programming journey began
              with a curiosity about how websites and apps work. Over time, this curiosity turned into a passion for
              creating dynamic and efficient web applications. Starting with HTML and CSS, I gradually mastered
              JavaScript and then specialized in the MERN stack—MongoDB, Express.js, React.js, and Node.js.
            </p>
            <p>
              I truly enjoy building projects that solve real-world problems, focusing on creating fast, responsive, and
              user-friendly interfaces. Crafting clean, maintainable code and beautiful UI designs using Tailwind CSS and
              DaisyUI energizes me. I love working with React libraries and exploring modern tools like Firebase and JWT
              authentication to build secure and scalable applications.
            </p>
            <p>
              Beyond programming, I&apos;m a creative soul who enjoys painting and expressing ideas through art. I also like
              exploring the latest tech trends to stay ahead and spend time playing cricket to keep my mind and body
              balanced. I&apos;m always eager to learn new things, collaborate with like-minded people, and bring ideas to
              life.
            </p>
            <p>
              In short, I&apos;m a detail-oriented developer who values both creativity and logic. I believe programming is
              not just about writing code but about crafting experiences that make people&apos;s lives easier and more
              enjoyable.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
