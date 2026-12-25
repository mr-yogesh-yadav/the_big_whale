
import { useMemo, useState } from "react";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaMagnifyingGlass,
  FaRegClock,
  FaCalendarDays,
  FaRegNewspaper,
  FaChartLine,
  FaHandshake,
  FaBuilding,
  FaLightbulb,
  FaXmark,
} from "react-icons/fa6";

import "./Blog.css";

const articles = [
  {
    id: 1,
    category: "Business Growth",
    title: "How to Prepare Your Business for Funding Opportunities",
    excerpt:
      "Understand the important business details, documents and planning that can help you prepare for potential funding conversations.",
    date: "December 05, 2026",
    readTime: "6 min read",
    author: "The Big Whale Team",
    icon: <FaBuilding />,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    content: [
      "Preparing for a funding conversation starts with understanding your own business. Be clear about what your company does, who it serves and what stage it has reached.",
      "Keep important business information organised, including your business profile, financial records, growth plans and details about how additional capital could support your objectives.",
      "A clear and realistic business plan can help potential funding partners understand your vision. Explain your goals, your market and the challenges your business is working to solve.",
      "Every funding opportunity has its own requirements. Review the details carefully and make sure the opportunity is appropriate for your business."
    ]
  },
  {
    id: 2,
    category: "Funding Insights",
    title: "Understanding Different Business Funding Options",
    excerpt:
      "Explore the broad differences between common funding approaches and understand what businesses should consider.",
    date: "November 28, 2026",
    readTime: "5 min read",
    author: "The Big Whale Team",
    icon: <FaHandshake />,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Businesses may explore different ways to support their growth, depending on their stage, needs and long-term goals.",
      "Funding approaches can include equity investment, business loans, strategic partnerships and other arrangements. Each comes with different expectations and terms.",
      "Before exploring an opportunity, understand the costs, obligations, ownership implications and risks involved.",
      "Take time to review the terms and seek qualified professional guidance where necessary."
    ]
  },
  {
    id: 3,
    category: "Startup Guide",
    title: "Building a Strong Business Plan Before Seeking Funding",
    excerpt:
      "A practical overview of the key sections that make a business plan clear, structured and easy to understand.",
    date: "November 20, 2026",
    readTime: "7 min read",
    author: "The Big Whale Team",
    icon: <FaLightbulb />,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    content: [
      "A business plan helps communicate what your business does and where it wants to go.",
      "Start with a clear description of your product or service, your target audience and the problem your business aims to solve.",
      "Include your business model, market understanding, operational plan and realistic financial projections.",
      "Keep the information consistent and update the plan as your business develops."
    ]
  },
  {
    id: 4,
    category: "Business Growth",
    title: "Why Business Networking Matters for Growing Companies",
    excerpt:
      "Discover how meaningful professional connections can create opportunities for collaboration and business development.",
    date: "November 12, 2026",
    readTime: "4 min read",
    author: "The Big Whale Team",
    icon: <FaChartLine />,
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Building relationships is an important part of business development.",
      "Professional networks can help business owners exchange ideas, learn from other experiences and discover potential collaboration opportunities.",
      "Focus on building genuine relationships, communicating clearly and understanding the needs of the people you connect with.",
      "Strong networks take time to develop, but they can become a valuable part of a company's long-term growth journey."
    ]
  },
  {
    id: 5,
    category: "Funding Insights",
    title: "What Do Potential Funding Partners Look For?",
    excerpt:
      "Learn about common factors that may be considered when businesses approach potential funding partners.",
    date: "November 05, 2026",
    readTime: "6 min read",
    author: "The Big Whale Team",
    icon: <FaHandshake />,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Different funding partners have different evaluation criteria.",
      "They may consider the business model, market opportunity, management experience, financial information and the purpose of funding.",
      "Clear communication and well-organised documentation can make it easier to understand a business proposal.",
      "There is no universal checklist or guarantee of funding. Requirements depend on the individual opportunity and partner."
    ]
  },
  {
    id: 6,
    category: "Startup Guide",
    title: "From Business Idea to a Structured Growth Plan",
    excerpt:
      "Turn your business vision into practical milestones with a clear approach to planning and execution.",
    date: "October 29, 2026",
    readTime: "5 min read",
    author: "The Big Whale Team",
    icon: <FaLightbulb />,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
    content: [
      "A business idea becomes easier to work on when it is translated into clear objectives.",
      "Identify the problem you want to solve, validate your assumptions and understand your target customers.",
      "Break your larger goals into smaller milestones covering product development, customer acquisition and operations.",
      "Review progress regularly and adjust your plan as you learn more about your market."
    ]
  },
];

const categories = [
  "All Articles",
  "Business Growth",
  "Funding Insights",
  "Startup Guide",
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Articles" ||
        article.category === activeCategory;

      const matchesSearch =
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(search.toLowerCase());

      return (
        matchesCategory &&
        matchesSearch &&
        !article.featured
      );
    });
  }, [activeCategory, search]);

  return (
    <main className="tw-blog-page">

      {/* HERO */}
      <section className="tw-blog-hero">
        <div className="tw-blog-hero-inner">

          <div className="tw-blog-hero-content">
            <span className="tw-blog-eyebrow">
              <FaRegNewspaper />
              THE BIG WHALE JOURNAL
            </span>

            <h1>
              Ideas That Inspire
              <span> Business Growth.</span>
            </h1>

            <p>
              Explore business insights, funding knowledge and practical
              ideas designed to help entrepreneurs move forward.
            </p>

            <a href="#blog-articles" className="tw-blog-hero-btn">
              Explore Articles <FaArrowRight />
            </a>
          </div>

          <div className="tw-blog-hero-visual">
            <div className="tw-blog-hero-image">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                alt="Modern business workspace"
              />

              <div className="tw-blog-floating-card">
                <span>INSIGHTS FOR</span>
                <strong>What's Next?</strong>
                <div className="tw-blog-floating-icon">
                  <FaChartLine />
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="tw-blog-hero-bottom">
          <span>BUSINESS</span>
          <span>GROWTH</span>
          <span>FUNDING</span>
          <span>OPPORTUNITIES</span>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="tw-blog-featured">
        <div className="tw-blog-section-heading">
          <div>
            <span className="tw-blog-label">EDITOR'S PICK</span>
            <h2>Featured Article</h2>
          </div>

          <span className="tw-blog-heading-note">
            Selected insights for ambitious businesses
          </span>
        </div>

        <div className="tw-blog-featured-card">
          <div className="tw-blog-featured-image">
            <img
              src={featuredArticle.image}
              alt={featuredArticle.title}
            />
            <span className="tw-blog-image-tag">FEATURED</span>
          </div>

          <div className="tw-blog-featured-content">
            <span className="tw-blog-category">
              {featuredArticle.category}
            </span>

            <h3>{featuredArticle.title}</h3>

            <p>{featuredArticle.excerpt}</p>

            <div className="tw-blog-meta">
              <span><FaCalendarDays /> {featuredArticle.date}</span>
              <span><FaRegClock /> {featuredArticle.readTime}</span>
            </div>

            <button
              className="tw-blog-read-btn"
              onClick={() => setSelectedArticle(featuredArticle)}
            >
              Read Full Article <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ALL ARTICLES */}
      <section className="tw-blog-list-section" id="blog-articles">

        <div className="tw-blog-section-heading">
          <div>
            <span className="tw-blog-label">EXPLORE OUR JOURNAL</span>
            <h2>Latest Articles</h2>
          </div>

          <p className="tw-blog-heading-note">
            Knowledge, ideas and perspectives for your next step.
          </p>
        </div>

        {/* FILTERS */}
        <div className="tw-blog-toolbar">
          <div className="tw-blog-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="tw-blog-search">
            <FaMagnifyingGlass />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* BLOG GRID */}
        <div className="tw-blog-grid">
          {filteredArticles.map((article) => (
            <article className="tw-blog-card" key={article.id}>

              <div className="tw-blog-card-image">
                <img src={article.image} alt={article.title} />

                <span className="tw-blog-card-icon">
                  {article.icon}
                </span>
              </div>

              <div className="tw-blog-card-content">
                <div className="tw-blog-card-top">
                  <span className="tw-blog-category">
                    {article.category}
                  </span>
                  <span className="tw-blog-card-date">
                    {article.date}
                  </span>
                </div>

                <h3>{article.title}</h3>

                <p>{article.excerpt}</p>

                <div className="tw-blog-card-footer">
                  <span><FaRegClock /> {article.readTime}</span>

                  <button
                    aria-label={`Read ${article.title}`}
                    onClick={() => setSelectedArticle(article)}
                  >
                    <FaArrowRight />
                  </button>
                </div>
              </div>

            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="tw-blog-empty">
            <FaRegNewspaper />
            <h3>No articles found</h3>
            <p>Try another search term or category.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Articles");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* NEWSLETTER CTA */}
      <section className="tw-blog-cta">
        <div className="tw-blog-cta-icon">
          <FaLightbulb />
        </div>

        <span>KEEP MOVING FORWARD</span>

        <h2>
          Every Big Idea
          <br />
          Starts With <em>Knowledge.</em>
        </h2>

        <p>
          Explore our insights and discover fresh perspectives
          for your business journey.
        </p>

        <a href="/contact" className="tw-blog-cta-btn">
          Connect With Us <FaArrowUpRightFromSquare />
        </a>
      </section>

      {/* ARTICLE MODAL */}
      {selectedArticle && (
        <div
          className="tw-blog-modal-overlay"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="tw-blog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="tw-blog-modal-close"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
            >
              <FaXmark />
            </button>

            <div className="tw-blog-modal-image">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
              />
            </div>

            <div className="tw-blog-modal-content">
              <span className="tw-blog-category">
                {selectedArticle.category}
              </span>

              <h2>{selectedArticle.title}</h2>

              <div className="tw-blog-meta">
                <span><FaCalendarDays /> {selectedArticle.date}</span>
                <span><FaRegClock /> {selectedArticle.readTime}</span>
              </div>

              <p className="tw-blog-modal-intro">
                {selectedArticle.excerpt}
              </p>

              {selectedArticle.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="tw-blog-modal-note">
                <strong>Important Note</strong>
                <p>
                  This article is for general educational and informational
                  purposes only. Funding availability, eligibility and
                  terms depend on individual businesses and funding partners.
                </p>
              </div>
            </div>
          </article>
        </div>
      )}

    </main>
  );
}

export default Blog;
