import ContactForm from "./ContactForm";

const services = [
  { name: "Website Development", info: "Fast aur mobile-friendly websites." },
  { name: "SEO", info: "Google par behtar dikhne mein madad." },
  { name: "Digital Marketing", info: "Sahi customers tak pahunchne ke liye ads." },
  { name: "Social Media", info: "Posts aur page management." },
  { name: "Branding & Design", info: "Logo, rang aur design." },
  { name: "AI Integration", info: "Chatbot aur automation." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D1B] text-white">
      <nav className="flex flex-wrap items-center justify-between gap-4 p-6">
        <span className="text-2xl font-bold">ZAPP AI</span>
        <div className="flex gap-6 text-[#A7B2C5]">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="flex flex-col items-center gap-4 px-6 py-32 text-center">
        <h1 className="text-5xl font-bold">Think Smarter. Build Faster.</h1>
        <p className="text-[#A7B2C5]">Digital Marketing & Web Development Agency</p>
        <a href="#services" className="rounded-full bg-[#2563EB] px-6 py-3 font-semibold">
          Explore Services
        </a>
      </section>

      <section id="services" className="px-6 py-24 text-center">
        <h2 className="text-3xl font-bold">Our Services</h2>
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-[#00D9FF]/30 bg-[#101A30] p-6">
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-[#A7B2C5]">{s.info}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 py-24 text-center">
        <h2 className="text-3xl font-bold">Contact Us</h2>
        <ContactForm />
      </section>
    </main>
  );
}