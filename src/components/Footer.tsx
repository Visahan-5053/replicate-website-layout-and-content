import casrLogo from "../assets/casr-logo.png";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

const quickLinks = [
  { label: "Home", href: "https://casrrpto.com/" },
  { label: "About Us", href: "https://casrrpto.com/about-us/" },
  { label: "Training Program", href: "https://casrrpto.com/training-program/" },
  { label: "Small Category", href: "https://casrrpto.com/small-category/" },
  { label: "Small & Medium Category", href: "https://casrrpto.com/small-and-medium-category/" },
  { label: "Director Profile", href: "https://casrrpto.com/director-profile/" },
  { label: "News", href: "https://casrrpto.com/news/" },
  { label: "Contact Us", href: "https://casrrpto.com/contact-us/" },
];

const policyLinks = [
  { label: "Privacy Policy", href: "https://casrrpto.com/privacy-policy/" },
  { label: "Terms & Conditions", href: "https://casrrpto.com/terms-and-conditions/" },
  { label: "Refund Policy", href: "https://casrrpto.com/refund-policy/" },
];

const linkClass = "text-white no-underline hover:text-gold hover:underline";

export default function Footer() {
  return (
    <footer className="bg-navy-deep pt-12 text-[15px] font-light text-white">
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-6 pb-10 md:grid-cols-12">
        <div className="space-y-4 md:col-span-4">
          <img src={casrLogo} alt="CASR RPTO" className="h-12 w-auto rounded bg-white p-1" />
          <p className="leading-relaxed text-white/90">
            India's first Remote Pilot Training Organisation (RPTO) under UAS Rules 2021, operated by the Centre for
            Aerospace Research.
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <PinIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
              <span>
                Remote Pilot Training Organization, Centre for Aerospace Research, MIT Campus, Anna University,
                Chromepet, Chennai – 600 044, Tamil Nadu, India.
              </span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
              <a href="tel:+919043505361" className={linkClass}>
                (+91) 9043 505 361
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MailIcon className="h-4 w-4 shrink-0 text-gold" />
              <a href="mailto:admin@casrrpto.com" className={linkClass}>
                admin@casrrpto.com
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h5 className="mb-4 text-[17px] font-medium text-orange">Popular Links</h5>
          <ul className="grid gap-2 sm:grid-cols-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h5 className="mb-4 text-[17px] font-medium text-orange">Policies & Enrolment</h5>
          <ul className="space-y-2">
            {policyLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="https://casrrpto.com/enroll/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                Enroll Now
              </a>
            </li>
          </ul>
          <h5 className="mb-2 mt-6 text-[17px] font-medium text-orange">Office Timing</h5>
          <p className="text-white/90">9:00 AM – 6:00 PM, Monday to Saturday</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-2 px-6 py-4 text-[13px] text-white/80 md:flex-row">
          <span>© {new Date().getFullYear()} Centre for Aerospace Research – Remote Pilot Training Organisation. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
