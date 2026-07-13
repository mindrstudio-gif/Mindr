import Link from "next/link";
import { site } from "@/lib/config/site";
import MindRMascot from "@/components/mascot/MindRMascot";

const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Examples", href: "/examples" },
      { label: "Pricing", href: "/pricing" },
      { label: "Create a Video", href: "/create" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact (coming soon)", href: "/help" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy (coming soon)", href: "/help" },
      { label: "Terms of Service (coming soon)", href: "/help" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-seam bg-charcoal">
      <div className="mx-auto grid max-w-wrap gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <MindRMascot state="idle" size={40} label="MindR logo" />
            <span className="font-display text-2xl font-bold text-snow">
              Mind<span className="text-pulse">R</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-fog">{site.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog/80">
            This website demonstrates the planned MindR product. Accounts, payments,
            and live video generation arrive in a later phase.
          </p>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-fog">
              {column.heading}
            </h2>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded text-snow/85 transition-colors hover:text-pulse-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-seam">
        <p className="mx-auto max-w-wrap px-4 py-5 text-sm text-fog sm:px-6">
          © {site.year} MindR. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
