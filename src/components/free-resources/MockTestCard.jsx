import { Link } from "react-router-dom";
import { Clock, ListChecks, ArrowRight } from "lucide-react";
import { SectionBadge, DifficultyBadge } from "./shared";
import { SECTION_LABELS } from "./examConstants";

export default function MockTestCard({ mock, featured = false }) {
  const minutes = Math.round(mock.durationSeconds / 60);
  return (
    <article
      className={`group relative flex flex-col rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(37,46,75,0.08)] ${
        featured ? "border-[#7542E8]/30 shadow-[0_8px_24px_rgba(117,66,232,0.08)]" : "border-slate-200/80"
      }`}
    >
      <div className="flex items-center gap-2">
        <SectionBadge section={mock.section} />
        <DifficultyBadge difficulty={mock.difficulty} />
      </div>

      <h3 className="mt-4 text-[19px] font-bold tracking-tight text-[#252E4B]">{mock.title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-[#252E4B]/65 flex-1">{mock.description}</p>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-[13px]">
        <div>
          <dt className="text-[#252E4B]/50">Duration</dt>
          <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-[#252E4B]">
            <Clock size={14} aria-hidden="true" /> {minutes} min
          </dd>
        </div>
        <div>
          <dt className="text-[#252E4B]/50">Questions</dt>
          <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-[#252E4B]">
            <ListChecks size={14} aria-hidden="true" /> {mock.questionCount}
          </dd>
        </div>
        <div>
          <dt className="text-[#252E4B]/50">Section</dt>
          <dd className="mt-0.5 font-semibold text-[#252E4B] truncate" title={SECTION_LABELS[mock.section]}>
            {mock.section}
          </dd>
        </div>
      </dl>

      <Link
        to={`/free-mock/${mock.slug}`}
        className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#252E4B] text-[14px] font-semibold text-white transition-colors hover:bg-[#7542E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7542E8]"
        aria-label={`Start ${mock.title}`}
      >
        Start Test <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}
