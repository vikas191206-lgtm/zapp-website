import Link from "next/link";
import { Page } from "../../ui";
export const metadata = { title: "ZAPP Digital Website | Portfolio", description: "How the ZAPP Digital website is built." };
export default function P() {
  return <Page title="ZAPP DIGITAL Official Website" intro="A digital agency website with service pages, interactive tools and an enquiry system."><p>Built with Next.js, React, TypeScript, Tailwind CSS, Supabase and Vercel.</p><p className="mt-3 text-[#515A69]">Status: internal project, live and still improving.</p><Link href="/" className="mt-6 inline-block underline">Visit the website</Link></Page>;
}
