import Link from "next/link";

interface SubpageFooterProps {
  className?: string;
}

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cancellation-and-refund", label: "Cancellation & Refund" },
];

export default function SubpageFooter({ className = "" }: SubpageFooterProps) {
  return (
    <footer className={`border-t border-gray-100 py-8 text-center text-sm text-gray-500 ${className}`.trim()}>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 px-4">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-emerald-600 transition-colors">
            {link.label}
          </Link>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-400">
        © {new Date().getFullYear()} Speed Boat Cruise Alleppey. All rights reserved.
      </p>
    </footer>
  );
}
