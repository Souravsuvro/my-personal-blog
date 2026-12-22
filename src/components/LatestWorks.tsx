import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { FaGithub, FaExternalLinkAlt, FaTags } from 'react-icons/fa';
import { isExternalUrl, latestWorks } from '../data/works';

const LatestWorks: React.FC = () => {
  const { theme } = useTheme();
  const [activeId, setActiveId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories
  const categories = Array.from(new Set(latestWorks.map(work => work.category)));

  // Group works into rows of two
  const filteredWorks = selectedCategory 
    ? latestWorks.filter(work => work.category === selectedCategory)
    : latestWorks;

  return (
    <section id="latest-works" className={`relative py-16 overflow-hidden ${
      theme === 'light' 
        ? 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50' 
        : 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
    }`}>
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-r from-green-400/10 to-blue-400/10 backdrop-blur-sm"
          >
            <h2 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
              Latest Works
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
          >
            Explore my recent projects showcasing UI/UX design and development expertise
          </motion.p>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3"
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === null
                  ? 'bg-green-400 text-white shadow-lg scale-105'
                  : theme === 'dark'
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Projects
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-green-400 text-white shadow-lg scale-105'
                    : theme === 'dark'
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedCategory || 'all'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8 mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {filteredWorks.map((work, index) => (
                <motion.article
                  key={work.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`group relative bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300`}
                  onMouseEnter={() => setActiveId(work.id)}
                  onMouseLeave={() => setActiveId(null)}
                >
                  {/* Project Image — tap toggles details overlay (touch devices) */}
                  <div
                    className="relative aspect-w-3 aspect-h-2 cursor-pointer"
                    onClick={() => setActiveId((id) => (id === work.id ? null : work.id))}
                  >
                    <div className={`absolute inset-0 z-10 transition-all duration-500 ${
                      activeId === work.id 
                        ? 'opacity-100 bg-gradient-to-t from-black/90 via-black/50 to-transparent'
                        : 'opacity-0 bg-gradient-to-t from-black/50 via-black/30 to-transparent'
                    }`} />
                    <img
                      src={work.imageUrl}
                      alt={work.title}
                      loading="lazy"
                      decoding="async"
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/600x400?text=${encodeURIComponent(work.title)}`;
                      }}
                    />
                    <div
                      className={`absolute inset-0 z-20 p-4 flex flex-col justify-end transition-all duration-500 ${
                        activeId === work.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
                      }`}
                      onClick={(e) => {
                        if ((e.target as HTMLElement).closest("a")) {
                          e.stopPropagation();
                        } else {
                          setActiveId((id) => (id === work.id ? null : work.id));
                        }
                      }}
                    >
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white backdrop-blur-sm`}>
                        {work.category}
                      </span>
                      <div className="flex gap-1">
                        {isExternalUrl(work.githubLink) && (
                          <a
                            href={work.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                          >
                            <FaGithub size={14} />
                          </a>
                        )}
                        {isExternalUrl(work.link) && (
                          <a
                            href={work.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                          >
                            <FaExternalLinkAlt size={14} />
                          </a>
                        )}
                        <Link
                          to={`/work/${work.slug}`}
                          className="px-2 py-1 rounded-full bg-[#FFB800] text-black text-[11px] font-semibold"
                        >
                          Case study
                        </Link>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-1">
                      {work.title}
                    </h3>
                    
                    <p className="text-gray-200 text-xs mb-3 line-clamp-2">
                      {work.description}
                    </p>
                    
                    <div className="flex items-center gap-1.5">
                      <FaTags className="text-gray-400 text-xs" />
                      <div className="flex flex-wrap gap-1.5">
                        {work.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-white/10 text-white backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  </div>
                  <div className={`flex items-center justify-between gap-3 px-4 py-3 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    <h3 className="text-sm font-semibold leading-snug">{work.title}</h3>
                    <Link
                      to={`/work/${work.slug}`}
                      className="shrink-0 text-xs font-semibold text-[#c48a00] dark:text-[#FFB800]"
                    >
                      Case study
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LatestWorks;
