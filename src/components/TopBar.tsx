import { ClockIcon, MailIcon, PhoneIcon } from "./Icons";

const announcements = [
  "Remote Pilot Certificate is mandatory for flying all drones except nano under the new UAS Rules 2021.",
  "A penalty of Rs. 25,000 is levied on flying a drone without a remote pilot licence.",
  "Projected industry requirement of 70,000+ licensed drone pilots by 2022.",
  "Enroll today and turn your passion for drones into a profession.",
];

export default function TopBar() {
  return (
    <div className="bg-navy text-white">
      <div className="mx-auto flex max-w-screen-2xl items-center gap-4 px-4 py-2 text-[15px]">
        <div className="hidden shrink-0 items-center gap-2 font-medium md:flex">
          <span className="text-white/80">RPTO</span>
          <span className="font-bold text-gold">UAS 2021</span>
        </div>

        <div className="ticker relative min-w-0 flex-1 overflow-hidden whitespace-nowrap">
          <div className="ticker-track">
            {announcements.map((text) => (
              <span key={text} className="mr-16 inline-flex items-center gap-2 text-[#F2F2F2]">
                <span className="rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase text-navy">
                  New
                </span>
                {text}
              </span>
            ))}
          </div>
        </div>

        <ul className="hidden shrink-0 items-center gap-5 text-[14px] lg:flex">
          <li>
            <a href="tel:+919043505361" className="inline-flex items-center gap-1.5 text-white hover:text-gold">
              <PhoneIcon className="h-4 w-4 text-gold" />
              +91 90435 05361
            </a>
          </li>
          <li>
            <a href="mailto:admin@casrrpto.com" className="inline-flex items-center gap-1.5 text-white hover:text-gold">
              <MailIcon className="h-4 w-4 text-gold" />
              admin@casrrpto.com
            </a>
          </li>
          <li>
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <ClockIcon className="h-4 w-4 text-gold" />
              9:00 AM – 6:00 PM, Mon–Sat
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
