"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/common/icon";
import { articles, blogCategories, blogTags, featuredArticle, projectSpotlights } from "@/components/blog/blog-data";

const ARTICLES_PER_PAGE = 6;

function SectionHeading({ title, description, id }) {
  return <div className="section-title blog-section-heading"><span className="title-rule" /><div><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

function BlogHero() {
  return (
    <section className="site-container blog-hero" aria-labelledby="blog-heading">
      <div className="blog-hero-copy">
        <p className="eyebrow"><Icon name="code" size={16} /> SufiDev Blog</p>
        <h1 id="blog-heading">Web Development Blog &amp; <span>Project Insights</span></h1>
        <p className="blog-hero-description">Tutorials, real project case studies, development guides, best practices and learnings from my full-stack web development journey.</p>
        <div className="blog-hero-actions">
          <a className="button button-primary" href="#latest-articles">Explore Articles <Icon name="arrow" size={16} /></a>
          <a className="button button-outline" href="https://github.com/md-sufiyan10" target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub</a>
        </div>
      </div>
      <div className="blog-hero-art">
        <Image src="/images/projects/projects-hero-art.png" alt="Developer-themed laptop illustration representing web development projects" fill priority sizes="(max-width: 760px) 100vw, 56vw" />
      </div>
    </section>
  );
}

function CategoryBar({ activeCategory, onChange }) {
  return (
    <section className="site-container blog-category-section" aria-labelledby="blog-category-heading">
      <SectionHeading title="Browse by Category" id="blog-category-heading" />
      <div className="blog-category-list" role="group" aria-label="Filter articles by category">
        {blogCategories.map((category) => (
          <button className={`blog-category${activeCategory === category ? " blog-category-active" : ""}`} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => onChange(category)}>
            <span>{category}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function FeaturedPost() {
  return (
    <article className="blog-featured-card">
      <div className="blog-featured-image"><Image src={featuredArticle.image} alt={featuredArticle.imageAlt} fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
      <div className="blog-featured-copy">
        <span className="blog-label blog-label-featured"><Icon name="star" size={14} /> Featured Post</span>
        <h2>{featuredArticle.title}</h2>
        <p>{featuredArticle.description}</p>
        <div className="blog-meta"><span className="blog-author-avatar" aria-hidden="true">MS</span><strong>Mohd Sufiyan</strong><span>Sample article preview</span><span><Icon name="clock" size={14} /> {featuredArticle.readingTime} min read</span></div>
        <a className="button button-primary blog-read-button" href="#project-spotlights">Explore Project Spotlights <Icon name="arrow" size={15} /></a>
      </div>
    </article>
  );
}

function Sidebar({ query, onSearch, onCategory }) {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubscribe(event) {
    event.preventDefault();
    setNotice("Newsletter signup is not connected, so your address was not submitted.");
  }

  return (
    <aside className="blog-sidebar" aria-label="Blog tools and links">
      <section className="blog-widget" aria-labelledby="blog-search-heading">
        <h2 id="blog-search-heading"><Icon name="search" size={18} /> Search Articles</h2>
        <form className="blog-search-form" onSubmit={(event) => event.preventDefault()}>
          <label className="visually-hidden" htmlFor="blog-search">Search articles</label>
          <input id="blog-search" value={query} onChange={(event) => onSearch(event.target.value)} placeholder="Search for tutorials, projects..." />
          <button type="submit" aria-label="Search articles"><Icon name="search" size={18} /></button>
        </form>
      </section>

      <section className="blog-widget" aria-labelledby="blog-widget-categories">
        <h2 id="blog-widget-categories"><Icon name="file" size={18} /> Categories</h2>
        <ul className="blog-category-links">
          {blogCategories.map((category) => <li key={category}><button type="button" onClick={() => onCategory(category)}><span><Icon name="arrow" size={13} />{category}</span></button></li>)}
        </ul>
      </section>

      <section className="blog-widget" aria-labelledby="blog-widget-projects">
        <h2 id="blog-widget-projects"><Icon name="code" size={18} /> My Projects</h2>
        <ul className="blog-project-links">
          {projectSpotlights.map((project) => <li key={project.id}><Link href={project.projectHref || "/projects"}><span className={`blog-project-mark blog-mark-${project.brand}`}>{project.name.slice(0, 1)}</span><strong>{project.name}</strong><Icon name="external" size={14} /></Link></li>)}
        </ul>
      </section>

      <section className="blog-widget" aria-labelledby="blog-popular-heading">
        <h2 id="blog-popular-heading"><Icon name="fire" size={18} /> Popular Posts</h2>
        <ul className="blog-popular-list">
          {[featuredArticle, ...articles.slice(1, 3)].map((article) => <li key={article.title}><a href="#latest-articles"><span className="blog-popular-thumb"><Image src={article.image} alt="" fill sizes="64px" /></span><span><strong>{article.title}</strong><small>{article.readingTime} min read · sample preview</small></span></a></li>)}
        </ul>
      </section>

      <section className="blog-widget" aria-labelledby="blog-tags-heading">
        <h2 id="blog-tags-heading"><Icon name="tag" size={18} /> Tags</h2>
        <div className="blog-tag-cloud">{blogTags.map((tag) => <button type="button" key={tag} onClick={() => onSearch(tag)}>{tag}</button>)}</div>
      </section>

      <section className="blog-widget blog-subscribe-widget" aria-labelledby="blog-subscribe-heading">
        <h2 id="blog-subscribe-heading"><Icon name="mail" size={18} /> Subscribe to Updates</h2>
        <p>Get the latest articles, project updates and tutorials in your inbox.</p>
        <form className="blog-subscribe-form" onSubmit={handleSubscribe}>
          <label className="visually-hidden" htmlFor="blog-subscribe-email">Email address</label>
          <input id="blog-subscribe-email" type="email" required value={subscribeEmail} onChange={(event) => setSubscribeEmail(event.target.value)} placeholder="Enter your email address" />
          <button className="button button-primary" type="submit">Subscribe <Icon name="arrow" size={15} /></button>
        </form>
        {notice && <p className="blog-form-notice" role="status">{notice}</p>}
      </section>
    </aside>
  );
}

function ProjectSpotlights() {
  return (
    <section className="blog-section" id="project-spotlights" aria-labelledby="project-spotlights-heading">
      <SectionHeading title="Projects I've Built" description="Explore real-world websites and applications I've worked on, along with their features, technologies, and implementation details." />
      <div className="blog-spotlight-grid">
        {projectSpotlights.map((project) => (
          <article className={`blog-spotlight-card blog-spotlight-${project.brand}`} key={project.id}>
            <div className="blog-spotlight-image"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw" /></div>
            <div className="blog-spotlight-content"><span className="blog-spotlight-type">{project.categoryLabel}</span><h3>{project.name}</h3><p>{project.description}</p>{project.id === "xevo-tools" && <span className="blog-spotlight-status">{project.status}</span>}<ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              <div className="blog-spotlight-actions">{project.caseStudyHref ? <Link href={project.caseStudyHref}>Read Case Study <Icon name="arrow" size={14} /></Link> : <span aria-disabled="true" title="A case study page is not available yet">Case Study preview</span>}{project.liveUrl && <a className="blog-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit Live Website <Icon name="external" size={14} /></a>}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ArticleCard({ article }) {
  return (
    <article className="blog-article-card">
      <div className="blog-article-image"><Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 30vw" /></div>
      <div className="blog-article-content"><span className={`blog-label blog-label-${article.category.toLowerCase().replaceAll(" ", "-")}`}>{article.category}</span><h3>{article.title}</h3><p>{article.description}</p><div className="blog-article-meta"><span><Icon name="calendar" size={14} /> Sample preview</span><span><Icon name="clock" size={14} /> {article.readingTime} min read</span></div></div>
    </article>
  );
}

function ArticleList({ category, query, onQueryChange }) {
  const [page, setPage] = useState(1);
  const filteredArticles = useMemo(() => articles.filter((article) => {
    const matchesCategory = category === "All Posts" || article.category === category || article.tags.includes(category);
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = !normalizedQuery || [article.title, article.description, article.category, ...article.tags].join(" ").toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  }), [category, query]);
  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filteredArticles.slice((currentPage - 1) * ARTICLES_PER_PAGE, currentPage * ARTICLES_PER_PAGE);

  return (
    <section className="blog-section" id="latest-articles" aria-labelledby="latest-articles-heading">
        <SectionHeading title="Latest Articles & Tutorials" description="Sample article previews about Java, tutorials and development insights." />
      {query && <p className="blog-search-summary">Showing results for “{query}” <button type="button" onClick={() => { onQueryChange(""); setPage(1); }}>Clear search</button></p>}
      {pageItems.length ? <div className="blog-article-grid">{pageItems.map((article) => <ArticleCard key={article.id} article={article} />)}</div> : <p className="blog-empty-state">No article previews match those filters. Try another category or search term.</p>}
      {pageCount > 1 && <nav className="blog-pagination" aria-label="Article pages">
        <button type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}><Icon name="arrow" size={14} /> Previous</button>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button type="button" key={number} className={currentPage === number ? "blog-page-active" : ""} aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}
        <button type="button" disabled={currentPage === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>Next <Icon name="arrow" size={14} /></button>
      </nav>}
    </section>
  );
}

function TopicBanner() {
  return <section className="site-container blog-topic-banner" aria-labelledby="blog-topic-heading"><div className="blog-topic-icon"><Icon name="monitor" size={42} /><span>&lt;/&gt;</span></div><div><h2 id="blog-topic-heading">Have a topic you want me to write about?</h2><p>Let me know your suggestions or questions. I’d love to create a detailed guide for you.</p></div><Link className="button button-primary" href="/contact#contact-form"><Icon name="send" size={16} /> Suggest a Topic <Icon name="arrow" size={15} /></Link></section>;
}

export default function BlogContent() {
  const [activeCategory, setActiveCategory] = useState("All Posts");
  const [query, setQuery] = useState("");

  function selectCategory(category) {
    setActiveCategory(category);
    setQuery("");
  }

  return <main className="blog-page">
    <BlogHero />
    <CategoryBar activeCategory={activeCategory} onChange={selectCategory} />
    <div className="site-container blog-body-grid">
      <div className="blog-main-column">
        <FeaturedPost />
        <ProjectSpotlights />
        <ArticleList key={`${activeCategory}:${query}`} category={activeCategory} query={query} onQueryChange={setQuery} />
      </div>
      <Sidebar query={query} onSearch={setQuery} onCategory={selectCategory} />
    </div>
    <TopicBanner />
  </main>;
}
