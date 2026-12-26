// src/pages/BlogDetails.tsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { FaClock, FaCalendar, FaTag, FaArrowLeft } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { getBlogBySlug } from '../data/blogPosts';
import { getBlogContent } from '../data/blogContent';
import { cmsToStaticPost, useCmsPostBySlug, useMergedBlogPosts } from '../lib/cmsBlog';
import SocialShareButtons from '../components/SocialShareButtons';
import { StructuredData } from '../components/StructuredData';
import SEO from '../components/SEO';
import { PROFILE_LINKS, SITE_URL, shareUrl } from '../data/siteLinks';

const BlogDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { theme } = useTheme();
  const [imageUrl, setImageUrl] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [readingProgress, setReadingProgress] = useState(0);

  const allPosts = useMergedBlogPosts();
  const { post: cmsPost, checked: cmsChecked } = useCmsPostBySlug(slug);
  const staticPost = slug ? getBlogBySlug(slug) : undefined;
  const blogPost = staticPost ?? (cmsPost ? cmsToStaticPost(cmsPost) : undefined);
  const blogContent = slug ? getBlogContent(slug) : undefined;
  const rawArticleHtml = blogContent?.content ?? cmsPost?.content_html ?? null;
  const articleHtml = rawArticleHtml
    ? rawArticleHtml.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, "")
    : null;

  // Reading progress tracking
  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(progress);
    };

    window.addEventListener('scroll', updateReadingProgress);
    return () => window.removeEventListener('scroll', updateReadingProgress);
  }, []);

  // Load cover image
  useEffect(() => {
    if (!blogPost) {
      setImageUrl('');
      setIsImageLoading(false);
      return;
    }

    const loadImage = async () => {
      try {
        const image = typeof blogPost.coverImage === 'function'
          ? await blogPost.coverImage()
          : blogPost.coverImage;
        setImageUrl(image);
        setIsImageLoading(false);
      } catch (error) {
        console.error('Error loading blog post image:', error);
        setIsImageLoading(false);
      }
    };

    loadImage();
  }, [blogPost]);

  if (!slug) {
    return <Navigate to="/blog" replace />;
  }

  if (!blogPost) {
    if (!cmsChecked) {
      return (
        <div className={`min-h-screen pt-16 flex items-center justify-center ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
          <p className="text-lg">Loading…</p>
        </div>
      );
    }
    return <Navigate to="/404" replace />;
  }

  // Get related posts
  const currentIndex = allPosts.findIndex(post => post.slug === slug);
  const relatedPosts = allPosts
    .filter(post => post.slug !== slug && post.categories.some(cat => blogPost.categories.includes(cat)))
    .slice(0, 3);

  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const ogImageUrl = imageUrl
    ? imageUrl.startsWith('http')
      ? imageUrl
      : `${SITE_URL}${imageUrl}`
    : `${SITE_URL}/og-image.png`;
  const liveShare = shareUrl(`/blog/${slug}`);
  const githubHref = PROFILE_LINKS.find((l) => l.id === 'github')?.href;
  const linkedinHref = PROFILE_LINKS.find((l) => l.id === 'linkedin')?.href;
  const xHref = PROFILE_LINKS.find((l) => l.id === 'x')?.href;
  
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blogPost.title,
    "description": blogPost.excerpt,
    "image": ogImageUrl,
    "author": {
      "@type": "Person",
      "name": blogPost.author.name,
      "url": SITE_URL
    },
    "publisher": {
      "@type": "Organization",
      "name": "Sourav Suvra",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/favicon.svg`
      }
    },
    "datePublished": blogPost.publishedDate,
    "dateModified": blogPost.publishedDate,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "keywords": blogPost.tags.join(", "),
    "articleSection": blogPost.categories[0],
    "wordCount": articleHtml ? articleHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length : 1000,
    "timeRequired": `PT${blogPost.readTime}M`
  };

  return (
    <>
      <SEO
        title={`${blogPost.title} | Sourav Suvra`}
        description={blogPost.excerpt}
        keywords={blogPost.tags.join(', ')}
        image={ogImageUrl}
        url={canonicalUrl}
        type="article"
        author={blogPost.author.name}
        publishedTime={blogPost.publishedDate}
        articleSection={blogPost.categories[0]}
        articleTags={blogPost.tags}
      />

      <StructuredData type="BlogPosting" data={articleSchema} />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700 z-50">
        <div 
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <article className={`min-h-screen pt-16 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        {/* Navigation Breadcrumb */}
        <nav className="container mx-auto px-4 py-6">
          <div className="flex items-center space-x-2 text-sm">
            <Link 
              to="/" 
              className={`${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
            >
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link 
              to="/blog" 
              className={`${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
            >
              Blog
            </Link>
            <span className="text-gray-400">/</span>
            <span className="min-w-0 max-w-[45vw] truncate sm:max-w-md">
              {blogPost.title}
            </span>
          </div>
          
          <Link 
            to="/blog" 
            className={`inline-flex items-center space-x-2 mt-4 ${theme === 'dark' ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} transition-colors`}
          >
            <FaArrowLeft />
            <span>Back to All Posts</span>
          </Link>
        </nav>

        {/* Article Header */}
        <header className="container mx-auto px-4 mb-12">
          {/* Featured Image */}
          {!isImageLoading && imageUrl && (
            <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={imageUrl}
                alt={blogPost.title}
                className="w-full h-64 md:h-96 object-cover"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          )}

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {blogPost.categories.map(category => (
              <span
                key={category}
                className={`px-3 py-1.5 text-sm font-medium rounded-full ${theme === 'dark' ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}
              >
                {category}
              </span>
            ))}
          </div>

          {/* Title - Single H1 */}
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {blogPost.title}
          </h1>

          {/* Article Meta */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center space-x-3">
                <img
                  src={blogPost.author.avatar}
                  alt={blogPost.author.name}
                  width={48}
                  height={48}
                  decoding="async"
                  className="w-12 h-12 rounded-full border-2 border-blue-200"
                />
                <div>
                  <p className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {blogPost.author.name}
                  </p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    Full Stack Developer
                  </p>
                </div>
              </div>
              
              <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <div className="flex items-center space-x-1">
                  <FaCalendar />
                  <time dateTime={blogPost.publishedDate}>
                    {new Date(blogPost.publishedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                </div>
                <div className="flex items-center space-x-1">
                  <FaClock />
                  <span>{blogPost.readTime} min read</span>
                </div>
              </div>
            </div>

          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {blogPost.tags.map(tag => (
              <span
                key={tag}
                className={`px-3 py-1 text-sm rounded-lg ${theme === 'dark' ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} transition-colors`}
              >
                <FaTag className="inline mr-2" />
                {tag}
              </span>
            ))}
          </div>

          {/* Social Share */}
          <div className="border-t border-b border-gray-200 dark:border-gray-700 py-6">
            <div className="flex items-center justify-between">
              <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Share this article
              </span>
              <SocialShareButtons 
                url={liveShare}
                title={blogPost.title}
                description={blogPost.excerpt}
              />
            </div>
          </div>
        </header>

        {/* Article Content */}
        <main className="container mx-auto px-4">
          <div className={`prose prose-lg lg:prose-xl max-w-4xl mx-auto ${theme === 'dark' ? 'prose-invert' : ''} prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-li:leading-relaxed`}>
            {articleHtml ? (
              <div dangerouslySetInnerHTML={{ __html: articleHtml }} />
            ) : (
              <div className="text-center py-16">
                <h2 className="text-2xl font-bold mb-4">Blog Post Not Found</h2>
                <p className="text-gray-600 mb-8">Sorry, the content for this blog post could not be found.</p>
                <Link 
                  to="/blog"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FaArrowLeft className="mr-2" />
                  Back to Blog
                </Link>
              </div>
            )}
          </div>

          {/* Author Bio */}
          <div className={`max-w-4xl mx-auto mt-16 p-5 sm:p-8 rounded-2xl ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:space-x-4">
              <img
                src={blogPost.author.avatar}
                alt={blogPost.author.name}
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">About {blogPost.author.name}</h3>
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                  Full-stack product engineer working between the UK and Bangladesh. React, TypeScript, and practical AI intake tools.
                </p>
                <div className="flex flex-wrap gap-4">
                  {xHref && <a href={xHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">X</a>}
                  {linkedinHref && <a href={linkedinHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">LinkedIn</a>}
                  {githubHref && <a href={githubHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">GitHub</a>}
                </div>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="max-w-4xl mx-auto mt-16">
              <h3 className="text-2xl font-bold mb-8">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map(post => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'} transition-colors`}
                  >
                    <h4 className="font-semibold mb-2">{post.title}</h4>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                      {post.excerpt.substring(0, 100)}...
                    </p>
                    <div className="flex items-center text-sm text-blue-600">
                      <span>Read more</span>
                      <span className="ml-1">→</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Navigation */}
          <nav className="max-w-4xl mx-auto mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between">
              {previousPost ? (
                <Link 
                  to={`/blog/${previousPost.slug}`}
                  className={`flex-1 min-w-0 mr-4 p-4 sm:p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
                >
                  <div className="text-sm text-blue-600 mb-2">← Previous</div>
                  <div className="font-semibold line-clamp-2">{previousPost.title}</div>
                </Link>
              ) : (
                <div className="flex-1 mr-4"></div>
              )}
              
              {nextPost ? (
                <Link 
                  to={`/blog/${nextPost.slug}`}
                  className={`flex-1 min-w-0 ml-4 p-4 sm:p-6 rounded-lg text-right ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
                >
                  <div className="text-sm text-blue-600 mb-2">Next →</div>
                  <div className="font-semibold line-clamp-2">{nextPost.title}</div>
                </Link>
              ) : (
                <div className="flex-1 ml-4"></div>
              )}
            </div>
          </nav>

          <div className={`max-w-4xl mx-auto mt-16 p-8 rounded-2xl text-center ${theme === 'dark' ? 'bg-blue-900' : 'bg-blue-50'}`}>
            <h3 className="text-2xl font-bold mb-4">Follow in a reader</h3>
            <p className={`mb-6 ${theme === 'dark' ? 'text-blue-200' : 'text-blue-800'}`}>
              This site does not run a newsletter. Subscribe via RSS or ask the on-page guide about published posts.
            </p>
            <a
              href="/rss.xml"
              className="inline-flex px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              RSS feed
            </a>
          </div>
        </main>
      </article>
    </>
  );
};

export default BlogDetails;
