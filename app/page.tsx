import ContactForm from "./ContactForm";
import Wave from "./Wave";

const links = ["Home", "About", "Services", "Process", "Contact"];

const services = [
  { name: "Website Development", info: "Fast, mobile-friendly websites." },
  { name: "SEO", info: "Improve your visibility on Google." },
  { name: "Digital Marketing", info: "Ads that reach the right customers." },
  { name: "Social Media", info: "Content and page management." },
  { name: "Branding & Design", info: "Logos, colors and design." },
  { name: "AI Integration", info: "Chatbots and automation." },
];

const steps = ["Discovery", "Design", "Build", "Launch"];

const card = "rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <Wave />
      {/* Peeche ka blue glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#2563EB]/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-60 h-96 w-96 rounded-full bg-[#00D9FF]/25 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <nav className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur">
          <span className="flex items-center gap-2 text-xl font-bold">
            <img src="/zapp-logo.png" alt="Zapp AI logo" className="h-12 w-12" />
            ZAPP AI
          </span>
          <div className="flex flex-wrap gap-5 text-sm text-[#A7B2C5]">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>
            ))}
          </div>
          <a href="#contact" className="rounded-full bg-[#2563EB] px-5 py-2 text-sm font-semibold">Get Started</a>
        </nav>

        <section id="home" className="grid items-center gap-12 py-24 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full border border-[#00D9FF]/40 px-4 py-1 text-sm text-[#00D9FF]">
              Digital Marketing + Web Development
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
              AI Systems That Help Your{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#00D9FF] bg-clip-text text-transparent">Business Grow</span>
            </h1>
            <p className="mt-6 max-w-md text-[#A7B2C5]">
              Think Smarter. Build Faster. Websites, marketing and automation in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-xl bg-[#2563EB] px-6 py-3 font-semibold shadow-[0_0_30px_#2563EB]">Book a Free Call</a>
              <a href="#services" className="rounded-xl border border-white/20 px-6 py-3 font-semibold">Explore Services</a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#00D9FF]/30 bg-[#0B1330]/80 p-6 shadow-[0_0_80px_#2563EB55]">
            <p className="font-semibold">Zapp AI Toolkit</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.name} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
                  <div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D9FF]" />
                  {s.name}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 text-center">
          <h2 className="text-4xl font-bold">About Zapp AI</h2>
          <p className="mx-auto mt-6 max-w-2xl text-[#A7B2C5]">
            Hi, I am Vikas, the person behind Zapp AI. I help businesses grow online with websites, digital marketing and AI tools.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[#A7B2C5]">
            When you work with Zapp AI, you talk directly to the person doing the work.
          </p>
        </section>

        <section id="services" className="py-20 text-center">
          <h2 className="text-4xl font-bold">Our Services</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.name} className={`${card} text-left transition hover:-translate-y-1 hover:border-[#00D9FF]`}>
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-[#A7B2C5]">{s.info}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="py-20 text-center">
          <h2 className="text-4xl font-bold">How We Work</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step} className={card}>
                <p className="text-3xl font-bold text-[#00D9FF]">{i + 1}</p>
                <p className="mt-2">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-20 text-center">
          <h2 className="text-4xl font-bold">Contact Us</h2>
          <ContactForm />
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-sm text-[#A7B2C5]">
          © 2026 Zapp AI
        </footer>
      </div>
      <a href="https://wa.me/919324161963?text=Hi%20Zapp%20AI%2C%20I%20want%20to%20know%20about%20your%20services." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-black shadow-lg">WhatsApp Us</a>
    </main>
  );
}




