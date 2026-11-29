import React from "react";
import { Link } from "react-router-dom";

const AiDeskTeaser: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
            Free client tools
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            Brief, reply, and scope in minutes
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            AI Desk cuts discovery back-and-forth. Clients write a brief, copy a ready message, and
            see a transparent scope sketch — no API key required.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500"
        >
          Open AI Desk
        </Link>
      </div>
    </section>
  );
};

export default AiDeskTeaser;
