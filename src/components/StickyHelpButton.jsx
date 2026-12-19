import { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, Mail, X } from "lucide-react";

const PHONE = "+919400325294";
const PHONE_DISPLAY = "+91 9400325294";
const EMAIL = "testrightnow.edu@gmail.com";

export default function StickyHelpButton() {
  const [open, setOpen] = useState(false);
  const popoverRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom,1rem))] right-3.5 sm:right-5 z-[300] flex flex-col items-end gap-3">
      {open && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Contact TESTRIGHTNOW"
          className="bg-white border border-slate-200 rounded-2xl shadow-[0_20px_60px_rgba(37,46,75,0.16)] p-5 w-[264px] text-left"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13.5px] font-black text-[#252E4B] tracking-tight">
              Contact TESTRIGHTNOW
            </h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact popup"
              className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>

          {/* Contact Info */}
          <div className="space-y-2.5 mb-4">
            <a
              href={`tel:${PHONE}`}
              aria-label={`Call us at ${PHONE_DISPLAY}`}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] flex items-center justify-center shrink-0 group-hover:bg-[#DDD6FE]/60 transition-colors">
                <Phone size={14} className="text-[#7542E8]" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-semibold leading-none mb-0.5">Phone</p>
                <p className="text-[12.5px] font-bold text-[#252E4B] group-hover:text-[#7542E8] transition-colors">
                  {PHONE_DISPLAY}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Email us at ${EMAIL}`}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] flex items-center justify-center shrink-0 group-hover:bg-[#DDD6FE]/60 transition-colors">
                <Mail size={14} className="text-[#7542E8]" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-semibold leading-none mb-0.5">Email</p>
                <p className="text-[12px] font-bold text-[#252E4B] group-hover:text-[#7542E8] transition-colors break-all">
                  {EMAIL}
                </p>
              </div>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <a
              href={`tel:${PHONE}`}
              aria-label="Call Now"
              className="flex-1 h-9 rounded-lg bg-[#7542E8] hover:bg-[#6331D8] text-white text-[11.5px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone size={12} />
              Call Now
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Send Email"
              className="flex-1 h-9 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#252E4B] text-[11.5px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Mail size={12} />
              Email
            </a>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <div className="relative group">
        {!open && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-full right-0 mb-2 px-2.5 py-1 bg-[#252E4B] text-white text-[11px] font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none shadow-lg"
          >
            Need Help?
          </div>
        )}
        <button
          type="button"
          ref={buttonRef}
          onClick={() => setOpen((v) => !v)}
          aria-label="Need Help? Contact us"
          aria-expanded={open}
          aria-haspopup="dialog"
          className="w-12 h-12 rounded-2xl bg-[#7542E8] hover:bg-[#6331D8] hover:scale-105 active:scale-95 text-white shadow-[0_8px_24px_rgba(117,66,232,0.38)] flex items-center justify-center transition-all cursor-pointer"
        >
          {open ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>
    </div>
  );
}
