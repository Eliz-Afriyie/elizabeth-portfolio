import Image from "next/image";
import {
  heroExpertise,
  profile,
  projects,
  services,
  skills,
} from "@/data/portfolio";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "Resume", href: profile.resume, external: true },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#2b2b2b]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <a
            className="flex items-center gap-2 text-sm font-black uppercase tracking-wide"
            href="#top"
          >
            <span className="h-4 w-3 rounded-br-lg rounded-tl-lg bg-[#20c883]" />
            Elizabeth
          </a>
          <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-300 md:flex">
            {navItems.map((item) => (
              <a
                className="transition hover:text-[#20c883]"
                href={item.href}
                key={item.label}
                rel={item.external ? "noopener noreferrer" : undefined}
                target={item.external ? "_blank" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#2b2b2b]" id="top">
        <div className="relative mx-auto grid min-h-[650px] w-full max-w-6xl items-center px-6 pb-10 pt-24 md:grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10 py-20">
            <p className="text-lg text-zinc-200 sm:text-xl">Hi There!</p>
            <h1 className="mt-1 max-w-xl text-4xl font-black leading-none sm:text-5xl">
              I am{" "}
              <span
                aria-label={heroExpertise.join(", ")}
                className="expertise-rotator"
              >
                {heroExpertise.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </span>
            </h1>
            <p className="mt-1 text-xl text-zinc-200 sm:text-2xl">
              I make the complex simple.
            </p>
            <a className="button-primary mt-7" href={`mailto:${profile.email}`}>
              Contact Me
            </a>
          </div>

          <div className="relative h-[520px] self-end md:h-[650px]">
            <Image
              alt="Elizabeth Afriyie"
              className="object-cover object-[center_18%] grayscale"
              fill
              priority
              sizes="(min-width: 768px) 52vw, 100vw"
              src={profile.heroImage}
            />
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#2b2b2b] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#2b2b2b] to-transparent" />
          </div>

          <div className="relative z-10 col-span-full grid gap-6 border-t border-white/10 py-8 text-sm text-zinc-400 md:grid-cols-3">
            <div>
              <p className="font-bold text-white">Email</p>
              <a
                className="mt-2 block hover:text-[#20c883]"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="font-bold text-white">Phone</p>
              <a
                className="mt-2 block hover:text-[#20c883]"
                href={profile.phoneHref}
              >
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="font-bold text-white">Location</p>
              <p className="mt-2">{profile.location}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101010] py-20" id="about">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="relative min-h-[420px] overflow-hidden bg-[#242424]">
            <Image
              alt="Elizabeth Afriyie portrait"
              className="object-cover"
              fill
              sizes="(min-width: 768px) 36vw, 100vw"
              src={profile.aboutImage}
            />
          </div>

          <div>
            <p className="text-sm font-bold text-[#20c883]">Who am I?</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight">
              I am Elizabeth Afriyie, a {profile.role} and UI/UX Designer
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-zinc-400">
              {profile.summary} I focus on simple structure, responsive design,
              and interfaces that are easy for people to use.
            </p>

            <div className="mt-8 grid gap-4 border-y border-white/10 py-6 text-sm text-zinc-400 sm:grid-cols-2">
              <p>
                <span className="font-bold text-white">Name:</span>{" "}
                {profile.name}
              </p>
              <p>
                <span className="font-bold text-white">From:</span>{" "}
                {profile.location}
              </p>
              <p>
                <span className="font-bold text-white">Email:</span>{" "}
                {profile.email}
              </p>
              <p>
                <span className="font-bold text-white">Phone:</span>{" "}
                {profile.phone}
              </p>
              <p>
                <span className="font-bold text-white">Experience:</span>{" "}
                {profile.experience}
              </p>
            </div>

            <a
              className="button-primary mt-7"
              href={profile.resume}
              rel="noopener noreferrer"
              target="_blank"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#101010] py-20" id="services">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="relative">
            <p className="section-shadow">Services</p>
            <h2 className="relative text-3xl font-black">My Services</h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                className="bg-[#171717] p-8 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#1d1d1d]"
                key={service.title}
              >
                <div className="text-4xl font-black text-[#20c883]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 font-bold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101010] py-20" id="skills">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="relative">
            <p className="section-shadow">Skills</p>
            <h2 className="relative text-3xl font-black">Technical Skills</h2>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                className="border border-white/10 bg-[#171717] px-4 py-2 text-sm font-bold text-zinc-200"
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101010] py-20" id="portfolio">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="relative">
            <p className="section-shadow">Work</p>
            <h2 className="relative text-3xl font-black">Portfolio</h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                className="overflow-hidden border border-white/10 bg-[#171717]"
                key={project.title}
              >
                <div className="relative aspect-video overflow-hidden bg-[#242424]">
                  <Image
                    alt={`${project.title} screenshot`}
                    className="object-cover object-top transition duration-500 hover:scale-105"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    src={project.image}
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-2 text-sm font-bold text-[#20c883]">
                    {project.partner}
                  </p>
                  <p className="project-summary mt-4 leading-7 text-zinc-400">
                    {project.description}
                  </p>
                  <p className="project-role mt-4 text-sm leading-7 text-zinc-300">
                    <span className="font-bold text-white">Role:</span>{" "}
                    {project.role}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        className="bg-[#20c883]/10 px-3 py-1 text-xs font-bold text-[#20c883]"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    className="mt-7 inline-flex text-sm font-bold text-[#20c883] underline-offset-4 transition hover:text-[#2ee69a] hover:underline"
                    href={project.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View live project
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-16" id="contact">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold text-[#20c883]">Contact</p>
            <h2 className="mt-2 text-3xl font-black">
              Ready to work together?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="button-primary" href={`mailto:${profile.email}`}>
              Email Me
            </a>
            <a className="button-secondary" href={profile.phoneHref}>
              Call Me
            </a>
            <a
              className="button-secondary"
              href={profile.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            <a
              className="button-secondary"
              href={profile.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
