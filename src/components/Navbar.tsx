import { useState } from "react";
import casrLogo from "../assets/casr-logo.png";
import { CloseIcon, MenuIcon } from "./Icons";

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Training Program", href: "#training" },
  { label: "Why License", href: "#licence" },
  { label: "RPAS Types", href: "#rpas" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-2">
        <a href="#top" className="flex items-center" onClick={() => setOpen(false)}>
          <img src={casrLogo} alt="Centre for Aerospace Research - Remote Pilot Training Organisation" className="h-[50px] w-auto" />
        </a>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded p-2 text-navy lg:hidden"
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded px-3 py-2 text-[14px] text-black transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href="https://casrrpto.com/enroll/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded bg-gold px-5 py-2 text-[14px] font-medium text-white shadow hover:bg-[#c97f2f]"
            >
              Enroll Now
            </a>
          </li>
        </ul>
      </div>

      {open && (
        <ul className="border-t border-gray-200 bg-white px-4 pb-4 lg:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-gray-100 py-3 text-[15px] text-black hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="https://casrrpto.com/enroll/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded bg-gold px-5 py-2.5 text-center text-[15px] font-medium text-white"
            >
              Enroll Now
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
