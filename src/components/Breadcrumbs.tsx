import React from "react";
import { Link } from "react-router-dom";

export type Crumb = { label: string; to?: string };

const Breadcrumbs: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-6 text-sm">
    <ol className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {last || !item.to ? (
              <span className="max-w-[40ch] truncate text-slate-800 dark:text-slate-100">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-indigo-600 dark:hover:text-indigo-300">
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
