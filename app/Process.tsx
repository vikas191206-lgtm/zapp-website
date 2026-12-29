"use client";
import { useState } from "react";

const make = (icon: string, name: string, title: string, about: string, activities: string, you: string, get: string) => ({ icon, name, title, about, activities: activities.split("|"), you, get: get.split("|") });

const steps = [
  make("🔍", "Discovery", "Understanding Your Vision", "We start by learning about your business, goals and requirements.", "First consultation|Business and audience understanding|Current challenges|Feature discussion", "Share your goals, ideas and expectations.", "Requirement summary|Project scope"),
  make("🧭", "Strategy", "Planning the Right Solution", "We prepare a plan that fits your requirements.", "Solution and architecture planning|Technology selection|Feature priorities|Timeline estimate", "Review and approve the direction.", "Project roadmap|Proposed timeline|Scope document"),
  make("🎨", "Design", "Creating the Experience", "We shape the look and how people will use it.", "UI/UX planning|Wireframes and visual design|Brand consistency|Mobile layouts", "Review the design and give feedback.", "Design concepts|Approved design"),
  make("💻", "Development", "Bringing Ideas to Life", "The approved design becomes a working product.", "Frontend and backend|Database and API connections|Login, if required|Responsive build", "Review agreed milestones.", "Working website or app|Progress updates"),
  make("🧪", "Testing", "Quality and Performance Checks", "We check the product to find problems before launch.", "Function and form tests|Mobile and browser checks|Speed and security checks|Bug fixing", "Do a final review and share feedback.", "Tested product|Final review version"),
  make("🚀", "Launch", "Going Live", "The approved project is set up and published.", "Final approval|Domain and hosting setup|Deployment|Final checks", "Give approvals and any access needed.", "Live website or app|Basic handover notes"),
  make("🤝", "Support", "Ongoing Assistance", "Support keeps your product running properly. Cover and response time depend on the agreed service plan.", "Bug help|Maintenance|Agreed updates|Improvement ideas", "Report issues through the agreed channel.", "Support as per the agreed plan"),
];

const phases = [["Understand", "We learn about your business and needs."], ["Plan", "We define the solution and roadmap."], ["Build", "We design, develop and test."], ["Deliver", "We launch and provide agreed support."]];

const faqs = [
  ["How do I start a project?", "Send the enquiry form or message us on WhatsApp."],
  ["Do I get a quotation first?", "Yes. We discuss your needs and share a quote before starting."],
  ["Can I request changes during development?", "Yes. Larger changes may affect the timeline and cost."],
  ["Can I review the design?", "Yes. You review it and give feedback before we build."],
  ["How long does a project take?", "It depends on your requirements and the agreed scope."],
  ["Do you test before launch?", "Yes. We check functions, forms and mobile layouts."],
  ["Do you provide support after launch?", "It depends on the service plan we agree on."],
  ["Can I add features later?", "Yes. We discuss and quote new features separately."],
];

const card = "rounded-2xl border border-white/10 bg-white/5 p-5";
const btn = "rounded-xl border border-white/20 px-5 py-2 disabled:opacity-40";

export default function Process() {
  const [i, setI] = useState(0);
  const s = steps[i];
  return (
    <section id="process" className="py-20 text-center">
      <h2 className="text-4xl font-bold">How We Work</h2>
      <p className="mt-4 text-[#A7B2C5]">A transparent, structured process that turns your ideas into powerful digital solutions.</p>

      <div className="mt-10 grid gap-3 lg:grid-cols-7">
        {steps.map((x, n) => (
          <button key={x.name} onClick={() => setI(n)} aria-pressed={n === i} className={`flex items-center gap-3 rounded-2xl border p-4 lg:flex-col ${n === i ? "border-[#00D9FF] bg-[#00D9FF]/10 shadow-[0_0_25px_#00D9FF55]" : "border-white/10 bg-white/5"}`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2563EB] text-sm font-bold">{n + 1}</span>
            <span aria-hidden="true" className="text-2xl">{x.icon}</span>
            <span className="text-sm">{x.name}</span>
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-6 rounded-3xl border border-[#00D9FF]/30 bg-[#0B1330] p-6 text-left">
        <p className="text-sm text-[#00D9FF]">STEP {i + 1} of 7</p>
        <h3 className="mt-1 text-2xl font-bold">{s.title}</h3>
        <p className="mt-2 text-[#A7B2C5]">{s.about}</p>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <div><b>Activities</b><ul className="mt-2 list-disc pl-5 text-[#A7B2C5]">{s.activities.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div><b>Your part</b><p className="mt-2 text-[#A7B2C5]">{s.you}</p></div>
          <div><b>Deliverables</b><ul className="mt-2 list-disc pl-5 text-[#A7B2C5]">{s.get.map((a) => <li key={a}>{a}</li>)}</ul></div>
        </div>
        <div className="mt-6 flex justify-between">
          <button className={btn} disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button>
          <button className={btn} disabled={i === steps.length - 1} onClick={() => setI(i + 1)}>Next →</button>
        </div>
      </div>

      <h3 className="mt-16 text-3xl font-bold">From First Conversation to Final Delivery</h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {phases.map(([name, text], n) => (
          <div key={name} className={card}><p className="text-2xl font-bold text-[#00D9FF]">0{n + 1}</p><b>{name}</b><p className="mt-2 text-sm text-[#A7B2C5]">{text}</p></div>
        ))}
      </div>

      <h3 className="mt-16 text-3xl font-bold">Frequently Asked Questions</h3>
      <div className="mx-auto mt-8 max-w-3xl space-y-3 text-left">
        {faqs.map(([q, a]) => (
          <details key={q} className={card}><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-[#A7B2C5]">{a}</p></details>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-[#00D9FF]/30 bg-gradient-to-br from-[#2563EB]/30 to-[#00D9FF]/10 p-8">
        <h3 className="text-3xl font-bold">Ready to Bring Your Idea to Life?</h3>
        <p className="mt-3 text-[#A7B2C5]">Let’s understand your vision and find the right digital solution for your business.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="rounded-xl bg-[#2563EB] px-6 py-3 font-semibold">Start Your Project</a>
          <a href="https://wa.me/919324161963" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 px-6 py-3 font-semibold">Talk to Our Team</a>
        </div>
      </div>
    </section>
  );
}
