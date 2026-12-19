import { Phone, Mail } from "lucide-react";
import logo from "../assets/logo.png";

const CONTACT_PHONE_DISPLAY = "+91 9400325294";
const CONTACT_PHONE = "+919400325294";
const CONTACT_EMAIL = "testrightnow.edu@gmail.com";

export default function SiteFooter({ onNavigateHomeSection, onNavigatePage }) {
  return (
    <footer className="bg-[#12172A] text-slate-300 border-t border-white/10 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigatePage("home")}
              className="inline-flex items-center cursor-pointer"
              aria-label="TESTRIGHTNOW Home"
            >
              <img
                src={logo}
                alt="TESTRIGHTNOW"
                width="160"
                height="40"
                loading="lazy"
                className="h-10 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </button>
            <p className="text-[14px] text-slate-300 leading-relaxed max-w-xs">
              A guided CAT 2027 preparation system built by IIM Indore and IIM Ahmedabad alumni so you always know what to learn, practise, revise, and celebrate every single day.
            </p>
            <p className="text-[12px] font-semibold text-[#C4B5FD]">
              Know What To Study. Every Single Day.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/testrightnow.cat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TESTRIGHTNOW on Instagram"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7542E8] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://t.me/testrightnow"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TESTRIGHTNOW on Telegram"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7542E8] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21.5 4.5 2.5 11.8l6.2 2.3 2.3 6.4 3.4-4.1 4.8 3.6z" />
                  <path d="m8.7 14.1 12.8-9.6" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@testrightnow"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TESTRIGHTNOW on YouTube"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#7542E8] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-white mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("guided-learning")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Guided Learning &amp; Mastery Map
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("practice-revision")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Smart Practice &amp; Revision
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("momentum")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Progress &amp; Momentum
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("self-rewards")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Self-Rewards (Scratch &amp; Win)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("pricing")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection("faqs")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage("about")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage("contact")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage("colleges")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Target B-Schools
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage("knowledge-hub")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  CAT Knowledge Hub
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Legal Column */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-white mb-4">
                Student Helpline
              </h3>
              <div className="space-y-3 text-[13.5px]">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone size={15} className="text-[#A78BFA] shrink-0" />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail size={15} className="text-[#A78BFA] shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-white mb-3">
                Legal
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage("privacy-policy")}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage("terms-of-service")}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigatePage("refund-policy")}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Refund Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Non-Affiliation Notice */}
        <div className="pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-slate-400">
            <p>© {new Date().getFullYear()} TESTRIGHTNOW. All rights reserved.</p>
            <p className="text-slate-300 font-medium">
              Your CAT Preparation. Planned. Guided. Rewarded.
            </p>
          </div>
          <p className="text-[11.5px] text-slate-500 leading-relaxed">
            Disclaimer: TESTRIGHTNOW is an independent CAT preparation platform built by alumni of IIM Indore and IIM Ahmedabad. It is not affiliated with, endorsed by, or sponsored by any Indian Institute of Management (IIM) or the CAT Convening Committee. Preparation outcomes depend on individual consistency and effort.
          </p>
        </div>
      </div>
    </footer>
  );
}
