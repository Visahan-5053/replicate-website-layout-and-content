import { useState, type FormEvent, type ReactNode } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import TopBar from "./components/TopBar";
import { ArrowRightIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./components/Icons";
import heroDrone from "./assets/hero-drone.jpg";
import dronePilot from "./assets/drone-vector.png";

const TRAINING_URL = "https://casrrpto.com/training-program/";
const ENROLL_URL = "https://casrrpto.com/enroll/";

const tabs = [
  { label: "Overview", href: "#about" },
  { label: "Training Program", href: "#training" },
  { label: "Why License", href: "#licence" },
  { label: "RPAS Types", href: "#rpas" },
  { label: "Contact", href: "#contact" },
];

const trainingModules = [
  {
    title: "Theory Classes",
    text: "DGCA Rules and Regulations, Basic principles of flight, Fixed wing/ Rotary wing Operation and Aerodynamics, Basic UAS Introduction...",
  },
  {
    title: "Ground Training",
    text: "Hands-on UAS Training, Assembly maintenance and Handling, Ground Control Station (GCS) Training, Flight Logging...",
  },
  {
    title: "Simulator Training",
    text: "Identical UAS Flight training, Multiple Modes, Various atmospheric conditions, Dynamic wind conditions...",
  },
  {
    title: "UAS Training",
    text: "Pre flight training, Flying Training accompanied by Instructor (Dual transmitters), UAS Flight maneuvers, Take-off and Landing...",
  },
];

const licenceReasons = [
  {
    title: "UAS Rules",
    text: "Remote Pilot Certificate is mandatory with immediate effect for flying all drones except nano under the new \u201CUAS Rules 2021\u201D.",
  },
  {
    title: "Penalty",
    text: "A penalty of Rs. 25,000 shall be levied on a person flying without a remote pilot license under sub-rule (6) of rule 29 of UAS Rules.",
  },
  {
    title: "UAV Job Requirement",
    text: "Projected industry requirement of 70,000+ licensed drone pilots by 2022.",
  },
  {
    title: "Apply Eligibility",
    text: "18 years of age and above & shall have passed 10th class or its equivalent examination.",
  },
  {
    title: "License Validity",
    text: "DGCA – approved RPL validity (maximum of 10 years under UAS Rule 2021).",
  },
];

const rpasTypes = [
  { type: "Nano", weight: "Up to 250 gm" },
  { type: "Micro", weight: "More than 250 gm, up to 2 kg" },
  { type: "Small", weight: "More than 2 kg, up to 25 kg" },
  { type: "Medium", weight: "More than 25 kg, up to 150 kg" },
  { type: "Large", weight: "More than 150 kg" },
];

const courseOptions = [
  "Small Category",
  "Small & Medium Category",
  "Train the Trainer Program",
  "General Enquiry",
];

function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="pl-1 pt-10 text-[22px] font-medium text-gold md:pl-6">
      {children}
    </h2>
  );
}

function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`mx-auto max-w-screen-xl px-6 pb-10 ${className}`}>
      {children}
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: courseOptions[0], message: "" });

  const update = (field: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h3 className="text-xl font-medium text-gold">Thank you, {form.name || "there"}!</h3>
        <p className="mt-3 text-gray-700">
          Your request has been received. Our team will contact you on {form.phone || "your phone number"} shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", phone: "", course: courseOptions[0], message: "" });
          }}
          className="mt-6 rounded bg-navy px-5 py-2 text-[14px] text-white hover:bg-[#02307a]"
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1 w-full rounded border border-gray-300 bg-white px-3 py-2 text-[15px] text-gray-800 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded border border-gray-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[14px] font-medium text-gray-700">
          Name *
          <input required value={form.name} onChange={update("name")} className={inputClass} />
        </label>
        <label className="block text-[14px] font-medium text-gray-700">
          Email *
          <input required type="email" value={form.email} onChange={update("email")} className={inputClass} />
        </label>
        <label className="block text-[14px] font-medium text-gray-700">
          Phone *
          <input required type="tel" value={form.phone} onChange={update("phone")} className={inputClass} />
        </label>
        <label className="block text-[14px] font-medium text-gray-700">
          Select Course *
          <select value={form.course} onChange={update("course")} className={inputClass}>
            {courseOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-[14px] font-medium text-gray-700">
        Message
        <textarea rows={4} value={form.message} onChange={update("message")} className={inputClass} />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded bg-gold px-6 py-2.5 text-[15px] font-medium text-white shadow hover:bg-[#c97f2f]"
      >
        Send Request
        <ArrowRightIcon className="h-4 w-4" />
      </button>
    </form>
  );
}

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-white text-gray-800">
      <TopBar />
      <Navbar />

      {/* Hero */}
      <header className="relative isolate overflow-hidden">
        <img src={heroDrone} alt="Agricultural drone flying over a green field" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/30" />
        <div className="mx-auto flex max-w-screen-xl flex-col gap-6 px-6 py-20 text-white md:py-28">
          <p className="fade-up text-[15px] font-medium uppercase tracking-[0.2em] text-gold">
            CASR Remote Pilot Training Organisation
          </p>
          <h1 className="fade-up max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
            Make Your Career as Drone Pilot
          </h1>
          <p className="fade-up max-w-2xl border-l-4 border-gold pl-5 text-lg italic text-white/90">
            “Learn the art of flying drones and turn your passion into a profession.”
          </p>
          <div className="fade-up flex flex-wrap gap-4 pt-2">
            <a
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-gold px-6 py-3 font-medium text-white shadow-lg hover:bg-[#c97f2f]"
            >
              Join Today!
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#training"
              className="inline-flex items-center gap-2 rounded border border-white/70 px-6 py-3 font-medium text-white hover:bg-white hover:text-navy"
            >
              Training Program
            </a>
          </div>
        </div>
      </header>

      {/* Sticky tab bar (KSRCT style) */}
      <div className="sticky top-[66px] z-40 border-b border-gray-200 bg-white">
        <ul className="mx-auto flex max-w-screen-xl flex-wrap justify-center gap-1 px-4 pt-4">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <a
                href={tab.href}
                className="block rounded-t border border-transparent px-4 py-2 text-[15px] text-black hover:border-gray-200 hover:bg-gray-50 hover:text-gold"
              >
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick links strip */}
      <div className="mx-auto max-w-screen-xl px-6 pt-6 text-center text-[15px]">
        <a href="#about" className="px-3 text-navy hover:text-gold">About</a>|
        <a href="#training" className="px-3 text-navy hover:text-gold">Training Program</a>|
        <a href="#licence" className="px-3 text-navy hover:text-gold">Why License</a>|
        <a href="#rpas" className="px-3 text-navy hover:text-gold">RPAS Types</a>|
        <a href="#contact" className="px-3 text-navy hover:text-gold">Contact</a>
      </div>

      {/* About */}
      <Section id="about" className="pt-4">
        <SectionHeading>About Centre for Aerospace Research</SectionHeading>
        <div className="space-y-4 pl-1 pt-4 text-justify leading-relaxed text-gray-700 md:pl-6">
          <p>
            Since then CASR has utilized majority of its resources in the Design and Development of UAVs as an
            innovative solution for addressing several societal issues and drawbacks.
          </p>
          <p>
            With the dawn of Independence, the need for establishing a sound technological basis for proper industrial
            advancement of the country was realised. It was at this juncture that Mr. C. Rajam, with his characteristic
            pioneering spirit, patriotic fervour and unwavering enthusiasm founded the Madras Institute of Technology
            (MIT).
          </p>
        </div>

        <div className="mt-8 md:pl-6">
          <div className="rounded border-l-4 border-gold bg-gray-50 p-6">
            <p className="text-[13px] font-medium uppercase tracking-wider text-gold">Why Choose Us?</p>
            <h3 className="mt-2 text-xl font-medium text-navy">
              India’s First Remote Pilot Training Organisation Under UAS Rules – 2021.
            </h3>
          </div>
        </div>
      </Section>

      <hr className="mx-auto max-w-screen-xl border-gray-200" />

      {/* Training program */}
      <Section id="training">
        <SectionHeading>Drone Pilot Training Program</SectionHeading>
        <div className="grid items-center gap-10 pt-4 md:grid-cols-2 md:pl-6">
          <div className="space-y-5 text-justify leading-relaxed text-gray-700">
            <p>
              Go beyond and hone your pilot skills by harnessing our meritorious drone pilot training program to fulfil
              your drone dreams. Uncover your potential and let’s celebrate the quest of drones together!
            </p>
            <a
              href={ENROLL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-navy px-6 py-2.5 font-medium text-white hover:bg-[#02307a]"
            >
              Join Today!
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
          <div className="flex justify-center">
            <img src={dronePilot} alt="Pilot operating a drone with a remote controller" className="max-h-[360px] w-auto" />
          </div>
        </div>

        <div className="mt-12 md:pl-6">
          <div className="flex flex-wrap items-end gap-4 border-b border-gray-200 pb-4">
            <div>
              <p className="text-[14px] uppercase tracking-wider text-gray-500">Small &amp; Medium Category Drone</p>
              <h3 className="text-[19px] font-medium text-gold">About Training Program</h3>
            </div>
            <div className="ml-auto rounded bg-navy px-5 py-2 text-center text-white">
              <p className="text-2xl font-semibold leading-none text-gold">10 Days</p>
              <p className="text-[12px] uppercase tracking-wider text-white/80">Duration</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trainingModules.map((m) => (
              <article
                key={m.title}
                className="group flex flex-col rounded border border-gray-200 border-t-4 border-t-gold bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h4 className="text-[17px] font-medium text-navy">{m.title}</h4>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-gray-600">{m.text}</p>
                <a
                  href={TRAINING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-gold hover:text-navy"
                >
                  Look more
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <hr className="mx-auto max-w-screen-xl border-gray-200" />

      {/* Why license */}
      <Section id="licence">
        <SectionHeading>Why We Get License</SectionHeading>
        <div className="mt-6 grid gap-5 md:pl-6 sm:grid-cols-2 lg:grid-cols-3">
          {licenceReasons.map((r, i) => (
            <div key={r.title} className="rounded border border-gray-200 bg-white p-6 shadow-sm">
              <span className="text-[13px] font-semibold text-gold">0{i + 1}</span>
              <h4 className="mt-1 text-[18px] font-medium text-navy">{r.title}</h4>
              <p className="mt-3 text-[14px] leading-relaxed text-gray-600">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <hr className="mx-auto max-w-screen-xl border-gray-200" />

      {/* RPAS types */}
      <Section id="rpas">
        <SectionHeading>Know About RPAS Types</SectionHeading>
        <div className="mt-6 overflow-x-auto md:pl-6">
          <table className="w-full border border-gray-200 text-left text-[15px]">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Weight Range</th>
              </tr>
            </thead>
            <tbody>
              {rpasTypes.map((row, i) => (
                <tr key={row.type} className={`border-t border-gray-200 ${i % 2 === 1 ? "bg-gray-50" : "bg-white"}`}>
                  <td className="px-5 py-3 font-medium text-navy">{row.type}</td>
                  <td className="px-5 py-3 text-gray-700">{row.weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <hr className="mx-auto max-w-screen-xl border-gray-200" />

      {/* Contact */}
      <Section id="contact">
        <SectionHeading>Let’s discuss about this course</SectionHeading>
        <div className="mt-6 grid gap-10 md:pl-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <p className="text-[15px] leading-relaxed text-gray-700">
              To make requests for further information, contact us via phone or mail. Need a hand? Send a request for a
              call back.
            </p>
            <ul className="space-y-5 text-[15px]">
              <li className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span className="text-gray-700">
                  Remote Pilot Training Organization, Centre for Aerospace Research, MIT Campus, Anna University,
                  Chromepet, Chennai – 600 044. Tamil Nadu, India.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-gold" />
                <a href="tel:+919043505361" className="text-gray-700 hover:text-gold">
                  (+91) 9043 505 361
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 shrink-0 text-gold" />
                <a href="mailto:admin@casrrpto.com" className="text-gray-700 hover:text-gold">
                  admin@casrrpto.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 shrink-0 text-gold" />
                <span className="text-gray-700">Office Timing: 9:00 AM – 6:00 PM, Monday to Saturday</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
