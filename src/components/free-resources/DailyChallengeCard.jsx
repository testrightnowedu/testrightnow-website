import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight } from "lucide-react";
import { contentInfo } from "../../services/freeResourcesService";

export default function DailyChallengeCard({ challenge }) {
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const minutes = Math.round(challenge.durationSeconds / 60);
  return (
    <article
      id="daily-challenge"
      className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#252E4B] to-[#3B2F7A] px-5 py-5 text-white sm:flex-row sm:items-center sm:px-6"
    >
      <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10" aria-hidden="true">
        <CalendarDays size={22} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/55">{contentInfo.isDemo ? "Daily challenge · Demo test" : `Daily challenge · ${today}`}</p>
        <h2 className="mt-1 text-[17px] sm:text-[18px] font-bold tracking-tight">{challenge.title}</h2>
        <p className="mt-0.5 text-[13.5px] text-white/65">
          {challenge.questionCount} questions · {minutes} min · {challenge.difficulty}
        </p>
      </div>
      <Link
        to={`/free-mock/${challenge.slug}`}
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[14px] font-bold text-[#252E4B] transition-colors hover:bg-[#F5F3FF] hover:text-[#7542E8]"
      >
        Take today's challenge <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
