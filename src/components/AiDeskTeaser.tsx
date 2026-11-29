import React from "react";
import { Link } from "react-router-dom";

const AiDeskTeaser: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="glassmorphism flex flex-col gap-4 rounded-2xl p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-indigo-300">No API key</p>
          <h2 className="mt-2 text-2xl font-semibold">AI Desk for clients</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-300">
            Write a brief, a reply, and a prompt in the browser. Score a paragraph for clarity.
            The optional rewrite stays on your device.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-500 px-5 text-sm font-medium text-white"
        >
          Open AI Desk
        </Link>
      </div>
    </section>
  );
};

export default AiDeskTeaser;
