import Link from "next/link";
import { AppWindow, ArrowUpRight, Bot, ChartLine, Globe, Palette, PenTool, Search, Share2, ShoppingCart } from "lucide-react";
import { services } from "./services-data";

const icons = { "website-development": Globe, "web-applications": AppWindow, "ecommerce-development": ShoppingCart, seo: Search, "digital-marketing": ChartLine, "social-media": Share2, "branding-design": Palette, "ui-ux-design": PenTool, "ai-integration": Bot } as Record<string, typeof Globe>;

export function Page({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="bg-[#FFF4E5] px-5 text-[#07162D]">
      <div className="mx-auto max-w-6xl py-20">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#515A69]">{intro}</p>
        <div className="mt-14">{children}</div>
      </div>
    </main>
  );
}

export function ServiceList({ limit = 9 }: { limit?: number }) {
  return (
    <div className="border-t border-[#E5E2DA]">
      {services.slice(0, limit).map((s) => {
        const Icon = icons[s.slug] ?? Globe;
        return (
          <Link key={s.slug} href={`/services/${s.slug}`} className="group grid gap-3 border-b border-[#E5E2DA] py-7 md:grid-cols-[3rem_1fr_1.4fr_2rem]">
            <Icon className="text-[#1764F5]" strokeWidth={1.5} />
            <h2 className="text-xl font-medium group-hover:text-[#1764F5]">{s.name}</h2>
            <p className="text-[#515A69]">{s.short} {s.benefits.join(". ")}.</p>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
          </Link>
        );
      })}
    </div>
  );
}
