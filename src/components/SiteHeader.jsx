import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";
import { STUDENT_APP_URL } from "../constants";
import { trackMarketingEvent } from "../utils/analytics";

const NAV_ITEMS = [
  { label: "How It Works", sectionId: "how-it-works" },
  { label: "Features", sectionId: "guided-learning" },
  { label: "Rewards", sectionId: "self-rewards" },
  { label: "Pricing", sectionId: "pricing" },
  { label: "FAQs", sectionId: "faqs" },
];

export default function SiteHeader({ currentPage, onNavigateHomeSection, onNavigatePage, onStartFree }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleSectionClick = (sectionId, label) => {
    setMenuOpen(false);
    trackMarketingEvent("nav_link_clicked", "Navigation", label);
    onNavigateHomeSection(sectionId);
  };

  const handleLogoClick = () => {
    setMenuOpen(false);
    onNavigatePage("home");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/92 backdrop-blur-md border-b border-slate-200/70 transition-shadow duration-200 ${
        scrolled ? "shadow-[0_4px_24px_rgba(37,46,75,0.06)]" : ""
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex items-center shrink-0 cursor-pointer"
          aria-label="TESTRIGHTNOW Home"
        >
          <img
            src={logo}
            alt="TESTRIGHTNOW"
            width="160"
            height="40"
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSectionClick(item.sectionId, item.label)}
              className="text-[14px] font-semibold text-[#252E4B]/80 hover:text-[#7542E8] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/free-resources"
            onClick={() => trackMarketingEvent("nav_link_clicked", "Navigation", "Free Resources")}
            aria-current={currentPage === "free-resources" ? "page" : undefined}
            className={`text-[14px] font-semibold transition-colors ${
              currentPage === "free-resources" ? "text-[#7542E8]" : "text-[#252E4B]/80 hover:text-[#7542E8]"
            }`}
          >
            Free Resources
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <a
            href={STUDENT_APP_URL}
            onClick={() => trackMarketingEvent("login_clicked", "Navigation", "Header Log In")}
            className="hidden sm:inline-flex items-center px-3 py-2 text-[14px] font-semibold text-[#252E4B]/80 hover:text-[#7542E8] transition-colors"
          >
            Log in
          </a>

          <button
            type="button"
            onClick={() => onStartFree("Header")}
            className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-11 px-4 sm:px-5 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[13.5px] sm:text-[14px] font-bold shadow-[0_6px_18px_rgba(117,66,232,0.24)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Start Free</span>
            <ArrowRight size={15} className="hidden sm:inline" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-[#252E4B] hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-4 sm:px-6 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionClick(item.sectionId, item.label)}
                className="text-left px-3.5 py-3 rounded-xl text-[15px] font-semibold text-[#252E4B] hover:bg-[#F7F8FC] hover:text-[#7542E8] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/free-resources"
              onClick={() => {
                setMenuOpen(false);
                trackMarketingEvent("nav_link_clicked", "Navigation", "Free Resources");
              }}
              className={`text-left px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
                currentPage === "free-resources"
                  ? "bg-[#F5F3FF] text-[#7542E8]"
                  : "text-[#252E4B] hover:bg-[#F7F8FC] hover:text-[#7542E8]"
              }`}
            >
              Free Resources
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigatePage("about");
              }}
              className={`text-left px-3.5 py-3 rounded-xl text-[15px] font-semibold transition-colors cursor-pointer ${
                currentPage === "about"
                  ? "bg-[#F5F3FF] text-[#7542E8]"
                  : "text-[#252E4B] hover:bg-[#F7F8FC]"
              }`}
            >
              About Us
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={STUDENT_APP_URL}
              onClick={() => trackMarketingEvent("login_clicked", "Navigation", "Mobile Drawer Log In")}
              className="w-full h-11 rounded-xl border border-slate-200 text-[#252E4B] text-[14px] font-semibold flex items-center justify-center hover:bg-slate-50 transition-colors"
            >
              Log in to Student App
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartFree("Mobile Drawer");
              }}
              className="w-full h-12 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[15px] font-bold shadow-[0_6px_18px_rgba(117,66,232,0.24)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Free</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
