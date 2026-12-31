export const metadata = { title: "Privacy Policy", description: "How ZAPP DIGITAL collects and uses your enquiry details." };

const parts = [
  ["Information we collect", "When you send an enquiry we collect your name, email, phone number, optional WhatsApp number and business name, chosen service, budget and project description."],
  ["How we use it", "To reply to your enquiry, prepare a quotation and provide the services you ask for."],
  ["Services that process data", "Supabase stores enquiries on servers in Ireland. Resend sends us an email alert containing enquiry details. Vercel hosts the website and may keep technical logs. If you choose WhatsApp, its own privacy policy applies."],
  ["Cookies and analytics", "We have not added analytics or advertising cookies to this website."],
  ["Storage and security", "Access to stored enquiries is restricted. No online system can be guaranteed to be fully secure."],
  ["Retention", "We keep enquiry details while they are needed for your enquiry or project. You can ask us to delete them."],
  ["Sharing", "We do not sell your personal information. We share it with the services above to run the website, or when the law requires it."],
  ["Your choices and deletion requests", "You can ask to see, correct or delete your information by contacting us."],
  ["Children", "This website is meant for businesses and adults, not for children."],
  ["Changes", "We may update this policy. The date above shows the latest version."],
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-[#F1EBDD] px-5 py-8 text-[#101D35]">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-[#344D75]">← Home</a>
        <h1 className="mt-6 text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-[#6F7480]">ZAPP DIGITAL · Last updated: 30 December 2026</p>
        {parts.map(([title, text]) => (
          <section key={title} className="mt-6"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-2 text-[#6F7480]">{text}</p></section>
        ))}
        <section className="mt-6">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2"><a className="underline" href="https://wa.me/919324161963">WhatsApp: +91 93241 61963</a></p>
        </section>
      </div>
    </main>
  );
}
