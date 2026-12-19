import { Link } from "react-router-dom";
import { CalendarDays, Clock, ListChecks, ArrowRight } from "lucide-react";
import { DifficultyBadge } from "./shared";

export default function DailyChallengeCard({ challenge }) {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  return (
    <article className="rounded-2xl bg-[#252E4B] p-6 sm:p-8 text-white">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/60">
            <CalendarDays size={15} aria-hidden="true" /> Today's challenge · {today}
          </p>
          <h3 className="mt-3 text-[24px] sm:text-[28px] font-bold tracking-tight">{challenge.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/70">{challenge.description}</p>
          <dl className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px]">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Difficulty</dt>
              <dd><DifficultyBadge difficulty={challenge.difficulty} /></dd>
            </div>
            <div className="flex items-center gap-1.5 text-white/85">
              <dt className="sr-only">Questions</dt>
              <ListChecks size={16} aria-hidden="true" />
              <dd>{challenge.questionCount} questions</dd>
            </div>
            <div className="flex items-center gap-1.5 text-white/85">
              <dt className="sr-only">Duration</dt>
              <Clock size={16} aria-hidden="true" />
              <dd>{Math.round(challenge.durationSeconds / 60)} minutes</dd>
            </div>
          </dl>
        </div>
        <Link
          to={`/free-mock/${challenge.slug}`}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-bold text-[#252E4B] transition-colors hover:bg-[#F5F3FF] hover:text-[#7542E8]"
        >
          Start Challenge <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
