import { ReactElement } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";
import { SiUpwork, SiOrcid } from "react-icons/si";
import { PROFILE_LINKS, LEGAL_NAV, NAV_EXTRA } from "../data/siteLinks";
import ContentBlocks from "./ContentBlocks";

const iconFor = (id: string) => {
  switch (id) {
    case "github":
      return <FaGithub className="text-lg" />;
    case "linkedin":
      return <FaLinkedin className="text-lg" />;
    case "x":
      return <FaTwitter className="text-lg" />;
    case "upwork":
      return <SiUpwork className="text-lg" />;
    case "orcid":
      return <SiOrcid className="text-lg" />;
    default:
      return null;
  }
};

function Footer(): ReactElement {
  const social = PROFILE_LINKS.filter((l) => l.id !== "email" && l.id !== "site");

  return (
    <footer className="relative mt-16 border-t border-slate-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sourav Sarker Suvra</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">
              Product engineering, AI-assisted delivery, and clear client tools.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {social.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600 hover:text-indigo-600 dark:bg-gray-900 dark:text-gray-400 dark:hover:text-indigo-300"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  {iconFor(link.id)}
                </motion.a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_EXTRA.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/templates" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  Templates
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  AI Desk
                </Link>
              </li>
              <li>
                <Link to="/games" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  Games
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/growth" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  Growth tools
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                  RSS
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Legal</p>
            <ul className="mt-3 space-y-2 text-sm">
              {LEGAL_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-slate-700 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-300">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="mailto:suravsuvra007@gmail.com" className="text-slate-700 hover:text-indigo-600 dark:text-gray-300">
                  suravsuvra007@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <ContentBlocks placement="footer" />
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-gray-800 dark:text-gray-400 sm:flex-row">
          <span className="inline-flex items-center gap-2">
            Made with <FaHeart className="text-red-500" /> by Sourav Suvra
          </span>
          <span>&copy; {new Date().getFullYear()} Sourav Sarker Suvra</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
