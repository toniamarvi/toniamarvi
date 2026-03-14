export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      {/* Top navigation */}
      <header className="sticky top-0 z-10 border-b border-orange-200 bg-orange-100/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold tracking-tight text-orange-800">
            tonia<span className="text-orange-500">marvi</span>
          </div>
          <ul className="flex gap-6 text-sm font-medium text-orange-900">
            <li>
              <a href="#projects" className="hover:text-orange-600">
                Projects
              </a>
            </li>
            <li>
              <a href="#passion" className="hover:text-orange-600">
                Passion
              </a>
            </li>
            <li>
              <a href="#logs" className="hover:text-orange-600">
                Logs
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Main content */}
      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-12 lg:flex-row lg:py-16">
        {/* About me */}
        <section className="flex-1 space-y-6">
          <p className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
            About me
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Hi, I&apos;m Tonia – a builder who loves turning ideas into experiences.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-700 sm:text-base">
            I enjoy creating clean, thoughtful interfaces and experiences that feel warm,
            intuitive, and a little bit playful. My work usually lives at the intersection
            of <span className="font-medium text-orange-700">design</span> and{" "}
            <span className="font-medium text-orange-700">development</span> – from small
            experiments to full products.
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-700 sm:text-base">
            When I&apos;m not in front of a screen, you&apos;ll probably find me collecting
            ideas, learning something new, or refining the details on whatever I&apos;m
            currently obsessed with. This space is where I keep track of the projects I&apos;m
            building, the things I&apos;m passionate about, and little logs of what I&apos;ve
            been exploring lately.
          </p>
        </section>

        {/* Sidebar sections preview */}
        <aside className="flex-1 space-y-8 rounded-2xl border border-orange-100 bg-white/80 p-6 shadow-sm">
          <section id="projects" className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
              Projects
            </h2>
            <p className="text-sm text-zinc-700">
              A curated set of things I&apos;ve built – from playful experiments to more
              polished work in progress.
            </p>
          </section>

          <section id="passion" className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
              Passion
            </h2>
            <p className="text-sm text-zinc-700">
              The themes, ideas, and problems that keep me curious. This is the &quot;why&quot;
              behind what I create.
            </p>
          </section>

          <section id="logs" className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-700">
              Logs
            </h2>
            <p className="text-sm text-zinc-700">
              A simple stream of notes, snapshots, and learnings as I go – a living record
              instead of a polished archive.
            </p>
          </section>
        </aside>
      </main>
    </div>
  );
}
