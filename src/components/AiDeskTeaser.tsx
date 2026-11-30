import React from "react";
import { Link } from "react-router-dom";

const AiDeskTeaser: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
            Free client tools · no API key
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            Brief, reply, and scope in minutes
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            AI Desk cuts discovery back-and-forth. Clients write a brief, copy a ready email or
            WhatsApp message, and see a transparent scope sketch — all in the browser.
          </p>
          <ol className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
            <li className="rounded-full border border-slate-200 px-2.5 py-1 dark:border-white/10">
              1. Fill the brief
            </li>
            <li className="rounded-full border border-slate-200 px-2.5 py-1 dark:border-white/10">
              2. Copy reply or scope
            </li>
            <li className="rounded-full border border-slate-200 px-2.5 py-1 dark:border-white/10">
              3. Send or book a call
            </li>
          </ol>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
          <Link
            to="/tools"
            className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-600 px-5 text-sm font-medium text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500"
          >
            Open AI Desk
          </Link>
          <Link
            to="/services"
            className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 px-5 text-sm font-medium text-slate-800 hover:border-indigo-400 dark:border-white/15 dark:text-slate-100"
          >
            View services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AiDeskTeaser;
