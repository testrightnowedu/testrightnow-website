import { Link } from "react-router-dom";
import { Clock, ListChecks, ArrowRight } from "lucide-react";
import { SectionBadge, DemoBadge } from "./shared";
import { contentInfo } from "../../services/freeResourcesService";

const DIFFICULTY_DOT = { Easy: "bg-emerald-500", Medium: "bg-amber-500", Hard: "bg-rose-500" };

export default function MockTestCard({ mock }) {
  const minutes = Math.round(mock.durationSeconds / 60);
  return (
    <Link
      to={`/free-mock/${mock.slug}`}
      aria-label={`Start ${mock.title}`}
      className="group flex flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200/70 transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#7542E8]/40 hover:shadow-[0_12px_32px_rgba(37,46,75,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7542E8]"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <SectionBadge section={mock.section} />
          {contentInfo.isDemo && <DemoBadge />}
        </span>
        <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#252E4B]/60">
          <span className={`h-1.5 w-1.5 rounded-full ${DIFFICULTY_DOT[mock.difficulty] || "bg-slate-400"}`} aria-hidden="true" />
          {mock.difficulty}
        </span>
      </div>

      <h3 className="mt-4 text-[17px] font-bold tracking-tight text-[#252E4B]">{mock.title}</h3>
      <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-[#252E4B]/60 line-clamp-2">{mock.description}</p>

      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-3 text-[13px] font-medium text-[#252E4B]/70">
          <span className="flex items-center gap-1">
            <Clock size={14} aria-hidden="true" /> {minutes} min
          </span>
          <span className="flex items-center gap-1">
            <ListChecks size={14} aria-hidden="true" /> {mock.questionCount} Qs
          </span>
        </span>
        <span className="flex items-center gap-1 text-[13.5px] font-semibold text-[#7542E8]">
          Start <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
