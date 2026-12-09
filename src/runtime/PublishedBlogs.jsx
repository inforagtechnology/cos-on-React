// import { useEffect, useState } from "react";
// import { Link, useLocation, useParams } from "react-router-dom";
// import PageFrame from "./PageFrame.jsx";
// import { SiteFooter, SiteHeader } from "./SiteChrome.jsx";
// import { isSupabaseConfigured, supabase } from "./supabase.js";
// import "./admin.css";

// const BLOG_PAGE_STYLES = [
//   { href: "/blogs/Blog-main.css" },
//   { href: "/header-footer.css" },
// ];

// const BLOG_ARTICLE_STYLES = [
//   { href: "/header-footer.css" },
//   { href: "/blogs/style.css" },
// ];

// const CATEGORY_LABELS = {
//   "digital-marketing": "Digital Marketing",
//   "full-stack": "Full Stack Development",
// };

// function categoryLabel(category, categories = []) {
//   return categories.find((item) => item.slug === category)?.name
//     || CATEGORY_LABELS[category]
//     || category?.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
//     || "Blog";
// }

// const LEGACY_BLOG_PAGES = import.meta.glob("../pages/blogs/**/*.jsx");
// const NON_ARTICLE_PAGES = new Set([
//   "../pages/blogs/demo.jsx",
//   "../pages/blogs/Digital-Marketing/digital-marketing-blog.jsx",
//   "../pages/blogs/Digital-Marketing/header.jsx",
//   "../pages/blogs/Fullstack-Developer/Full-stack-blog.jsx",
//   "../pages/blogs/newhtml.jsx",
// ]);
// const TITLE_ACRONYMS = new Set([
//   "ai", "api", "bba", "bca", "css", "ecommerce", "git", "github", "hrm",
//   "html", "js", "mern", "mongodb", "seo", "ppc", "vs",
// ]);

// function titleFromSlug(slug) {
//   return slug
//     .split(/[-.]+/)
//     .filter(Boolean)
//     .map((word) => {
//       if (word.toLowerCase() === "fullstack") return "Full Stack";
//       if (word.toLowerCase() === "nodejs") return "Node.js";
//       if (TITLE_ACRONYMS.has(word.toLowerCase())) {
//         return word.toLowerCase() === "ecommerce" ? "E-Commerce" : word.toUpperCase();
//       }
//       return word.charAt(0).toUpperCase() + word.slice(1);
//     })
//     .join(" ");
// }

// export function HighlightedBlogTitle({ title }) {
//   const firstSpace = title.search(/\s/);
//   if (firstSpace === -1) return <span className="card-title__highlight">{title}</span>;

//   return (
//     <>
//       <span className="card-title__highlight">{title.slice(0, firstSpace)}</span>
//       {title.slice(firstSpace)}
//     </>
//   );
// }

// const LEGACY_BLOG_POSTS = Object.keys(LEGACY_BLOG_PAGES)
//   .filter((modulePath) => !NON_ARTICLE_PAGES.has(modulePath))
//   .map((modulePath) => {
//     const legacyPath = modulePath.replace("../pages", "").replace(/\.jsx$/, "");
//     const category = modulePath.includes("/Digital-Marketing/")
//       ? "digital-marketing"
//       : "full-stack";
//     const slug = legacyPath.slice(legacyPath.lastIndexOf("/") + 1);

//     return {
//       slug,
//       title: titleFromSlug(slug),
//       category,
//       legacyPath,
//       cover_image_url: null,
//       excerpt: "",
//     };
//   })
//   .sort((first, second) => first.title.localeCompare(second.title));

// function BlogLayout({
//   title,
//   description,
//   canonical,
//   children,
//   styles = BLOG_PAGE_STYLES,
//   header = <SiteHeader />,
//   footer = null,
// }) {
//   return (
//     <PageFrame
//       styles={styles}
//       scripts={[]}
//       head={
//         <>
//           <title>{title}</title>
//           {description && <meta name="description" content={description} />}
//           {canonical && <link rel="canonical" href={canonical} />}
//           <link rel="icon" href="/img/cos-white-logo2.png" type="image/webp" />
//         </>
//       }
//     >
//       {header}
//       {children}
//       {footer}
//     </PageFrame>
//   );
// }

// function parseArticleContent(content) {
//   const lines = content.split(/\r?\n/);
//   const blocks = [];
//   let index = 0;

//   while (index < lines.length) {
//     const line = lines[index].trim();
//     if (!line) {
//       index += 1;
//       continue;
//     }

//     const heading = line.match(/^(##|###)\s+(.+)$/);
//     if (heading) {
//       blocks.push({
//         type: heading[1] === "##" ? "heading" : "subheading",
//         text: heading[2].trim(),
//       });
//       index += 1;
//       continue;
//     }

//     const listMatch = line.match(/^([-*]|\d+\.)\s+(.+)$/);
//     if (listMatch) {
//       const ordered = /^\d+\./.test(listMatch[1]);
//       const items = [];
//       while (index < lines.length) {
//         const item = lines[index].trim().match(/^([-*]|\d+\.)\s+(.+)$/);
//         if (!item || /^\d+\./.test(item[1]) !== ordered) break;
//         items.push(item[2].trim());
//         index += 1;
//       }
//       blocks.push({ type: ordered ? "ordered-list" : "list", items });
//       continue;
//     }

//     const paragraph = [line];
//     index += 1;
//     while (index < lines.length && lines[index].trim()) {
//       paragraph.push(lines[index].trim());
//       index += 1;
//     }
//     blocks.push({ type: "paragraph", text: paragraph.join(" ") });
//   }

//   let headingIndex = 0;
//   return blocks.map((block) => {
//     if (block.type !== "heading" && block.type !== "subheading") return block;
//     headingIndex += 1;
//     const id = block.text
//       .toLowerCase()
//       .replace(/[^a-z0-9]+/g, "-")
//       .replace(/^-|-$/g, "");
//     return { ...block, id: `${id || "section"}-${headingIndex}` };
//   });
// }

// export function PublishedBlogCards({ category }) {
//   const [posts, setPosts] = useState([]);
//   const [status, setStatus] = useState("loading");

//   useEffect(() => {
//     let active = true;

//     async function loadPosts() {
//       if (!isSupabaseConfigured) {
//         setStatus("unavailable");
//         return;
//       }

//       const { data, error } = await supabase
//         .from("blog_posts")
//         .select("id, slug, title, excerpt, cover_image_url, category, published_at")
//         .eq("status", "published")
//         .eq("category", category)
//         .order("published_at", { ascending: false })
//         .limit(6);

//       if (!active) return;
//       if (error) {
//         setStatus("error");
//         return;
//       }

//       setPosts(data || []);
//       setStatus("ready");
//     }

//     loadPosts();
//     return () => {
//       active = false;
//     };
//   }, [category]);

//   if (status === "loading" || (status === "ready" && posts.length === 0)) return null;
//   if (status === "unavailable") {
//     return <p className="published-blog-load-message" role="status">New articles are temporarily unavailable.</p>;
//   }
//   if (status === "error") {
//     return <p className="published-blog-load-message" role="status">New articles couldn’t be loaded.</p>;
//   }

//   return posts.map((post) => (
//     <Link
//       className="blog-card blog-card-link"
//       key={post.id}
//       to={`/blogs/posts/${post.slug}`}
//     >
//       {post.cover_image_url ? (
//         <img src={post.cover_image_url} alt={post.title} className="card-thumbnail" />
//       ) : (
//         <div className="published-blog-card__placeholder card-thumbnail" aria-hidden="true">
//           COS
//         </div>
//       )}
//       <div className="card-overlay">
//         <h2 className="card-title">
//           <HighlightedBlogTitle title={post.title} />
//         </h2>
//       </div>
//     </Link>
//   ));
// }

// export function PublishedBlogIndex() {
//   const [posts, setPosts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [category, setCategory] = useState("all");
//   const [status, setStatus] = useState("loading");

//   useEffect(() => {
//     let active = true;

//     async function loadPosts() {
//       if (!isSupabaseConfigured) {
//         setStatus("unavailable");
//         return;
//       }

//       const [postsResult, categoriesResult] = await Promise.all([
//         supabase
//           .from("blog_posts")
//           .select("id, slug, title, excerpt, cover_image_url, category, published_at")
//           .eq("status", "published")
//           .order("published_at", { ascending: false })
//           .limit(100),
//         supabase
//           .from("blog_categories")
//           .select("name, slug, sort_order")
//           .order("sort_order", { ascending: true })
//           .order("name", { ascending: true }),
//       ]);

//       if (!active) return;
//       if (postsResult.error) {
//         setStatus("error");
//         return;
//       }

//       setPosts(postsResult.data || []);
//       if (!categoriesResult.error) setCategories(categoriesResult.data || []);
//       setStatus("ready");
//     }

//     loadPosts();
//     return () => {
//       active = false;
//     };
//   }, []);

//   const visiblePosts = category === "all"
//     ? [...posts, ...LEGACY_BLOG_POSTS.filter((legacyPost) =>
//         !posts.some((post) => post.slug === legacyPost.slug)
//       )]
//     : [
//         ...posts.filter((post) => post.category === category),
//         ...LEGACY_BLOG_POSTS.filter((post) =>
//           post.category === category && !posts.some((publishedPost) => publishedPost.slug === post.slug)
//         ),
//       ];

//   const canonical = `${window.location.origin}/blogs`;
//   return (
//     <BlogLayout
//       title="Blogs & Articles | Code Of School"
//       description="Explore digital marketing and full stack development articles from Code Of School."
//       canonical={canonical}
//     >
//       <main className="dashboard-container published-blog-index">
//         <h1 className="blog-header">Blogs &amp; Articles</h1>
//         <p className="published-blog-index__intro">
//           Practical guides and insights from the Code Of School team.
//         </p>

//         <div className="filter-tags-cloud" aria-label="Filter blog articles">
//           {[
//             ["all", "All Articles"],
//             ...categories.map((item) => [item.slug, item.name]),
//           ].map(([value, label]) => (
//             <button
//               className={`tag-pill${category === value ? " active" : ""}`}
//               key={value}
//               onClick={() => setCategory(value)}
//               type="button"
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         {status === "loading" && <p className="published-blog-index__message">Loading new articles…</p>}
//         {status === "error" && (
//           <p className="published-blog-index__message" role="status">
//             New articles couldn’t be loaded. Existing articles are still available below.
//           </p>
//         )}
//         {visiblePosts.length > 0 && (
//           <>
//             <p className="results-counter">Showing {visiblePosts.length} articles</p>
//             <div className="blog-grid">
//               {visiblePosts.map((post) => (
//                 <Link
//                   className="blog-card blog-card-link published-blog-card"
//                   key={post.id || `${post.category}-${post.slug}`}
//                   to={post.legacyPath || `/blogs/posts/${post.slug}`}
//                 >
//                   {post.cover_image_url ? (
//                     <img src={post.cover_image_url} alt="" className="card-thumbnail" />
//                   ) : (
//                     <div className="published-blog-card__placeholder card-thumbnail" aria-hidden="true">
//                       COS
//                     </div>
//                   )}
//                   <div className="card-overlay">
//                     <span className="published-blog-card__category">
//                       {categoryLabel(post.category, categories)}
//                     </span>
//                     <h2 className="card-title">
//                       <HighlightedBlogTitle title={post.title} />
//                     </h2>
//                     {post.excerpt && <p className="published-blog-card__excerpt">{post.excerpt}</p>}
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           </>
//         )}
//       </main>
//     </BlogLayout>
//   );
// }

// export function PublishedBlogPage() {
//   const { slug } = useParams();
//   const location = useLocation();
//   const [post, setPost] = useState(null);
//   const [status, setStatus] = useState("loading");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [tocOpen, setTocOpen] = useState(false);

//   useEffect(() => {
//     let active = true;

//     async function loadPost() {
//       if (!isSupabaseConfigured) {
//         setStatus("unavailable");
//         return;
//       }

//       const { data, error } = await supabase
//         .from("blog_posts")
//         .select("slug, title, excerpt, content, cover_image_url, category, published_at")
//         .eq("slug", slug)
//         .eq("status", "published")
//         .maybeSingle();

//       if (!active) return;
//       if (error) {
//         setErrorMessage(error.message);
//         setStatus("error");
//       } else if (!data) {
//         setStatus("missing");
//       } else {
//         setPost(data);
//         setTocOpen(false);
//         setStatus("ready");
//       }
//     }

//     loadPost();
//     return () => {
//       active = false;
//     };
//   }, [slug]);

//   if (status !== "ready") {
//     const message = {
//       loading: "Loading article…",
//       unavailable: "Articles are temporarily unavailable.",
//       error: `We couldn’t load this article. ${errorMessage}`,
//       missing: "This article could not be found.",
//     }[status];

//     return (
//       <BlogLayout title="Blog Article | Code Of School">
//         <main className="published-article-state">
//           <p>{message}</p>
//           <Link to="/blogs">Back to blogs</Link>
//         </main>
//       </BlogLayout>
//     );
//   }

//   const contentBlocks = parseArticleContent(post.content);
//   const headings = contentBlocks.filter((block) =>
//     block.type === "heading" || block.type === "subheading"
//   );
//   const publishedDate = new Date(post.published_at).toLocaleDateString(undefined, {
//     year: "numeric",
//     month: "long",
//     day: "numeric",
//   });

//   return (
//     <BlogLayout
//       title={`${post.title} | Code Of School`}
//       description={post.excerpt}
//       canonical={`${window.location.origin}${location.pathname}`}
//       styles={BLOG_ARTICLE_STYLES}
//       header={null}
//       footer={<SiteFooter />}
//     >
//       <main className="container published-article published-article--legacy">
//         <SiteHeader />
//         <section className="hero-wrapper published-article__hero">
//           <div className="hero-left">
//             <div className="meta-info">Articles • {categoryLabel(post.category)} • Code Of School</div>
//             <h1>{post.title}</h1>
//             {post.excerpt && <h2 className="published-article__summary">{post.excerpt}</h2>}
//             <div className="author-section">
//               <img className="author-avatar" src="/img/g2.png" alt="Code Of School" />
//               <div className="author-details">
//                 <span className="author-name">Published by Code Of School</span>
//                 <span className="publish-date">{publishedDate}</span>
//               </div>
//             </div>
//           </div>
//           <div className="hero-right">
//             {post.cover_image_url ? (
//               <img className="hero-img" src={post.cover_image_url} alt={post.title} />
//             ) : (
//               <div className="hero-image-placeholder">Code Of School</div>
//             )}
//           </div>
//         </section>

//         <section className={`bp-content-section${headings.length ? "" : " published-article__no-toc"}`}>
//           {headings.length > 0 && (
//             <div className="bp-toc-wrapper">
//               <button
//                 className="bp-toc-toggle"
//                 type="button"
//                 aria-expanded={tocOpen}
//                 onClick={() => setTocOpen((open) => !open)}
//               >
//                 <span>Table of Contents</span>
//                 <span className="bp-toc-chevron" aria-hidden="true">⌄</span>
//               </button>
//               <aside className={`bp-toc-sidebar${tocOpen ? " bp-toc-open" : ""}`}>
//                 <div className="bp-toc-inner">
//                   <h4 className="bp-toc-heading">Table of Contents</h4>
//                   <ul className="bp-toc-list">
//                     {headings.map((heading) => (
//                       <li key={heading.id}>
//                         <a href={`#${heading.id}`}>{heading.text}</a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </aside>
//             </div>
//           )}
//           <div className="bp-article-body published-article__content">
//             {contentBlocks.map((block, index) => {
//               if (block.type === "heading") {
//                 return <h2 id={block.id} key={block.id}>{block.text}</h2>;
//               }
//               if (block.type === "subheading") {
//                 return <h3 id={block.id} key={block.id}>{block.text}</h3>;
//               }
//               if (block.type === "list" || block.type === "ordered-list") {
//                 const List = block.type === "ordered-list" ? "ol" : "ul";
//                 return (
//                   <List key={`list-${index}`}>
//                     {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
//                   </List>
//                 );
//               }
//               return <p key={`paragraph-${index}`}>{block.text}</p>;
//             })}
//           </div>
//         </section>
//       </main>
//     </BlogLayout>
//   );
// }


import { createElement, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import PageFrame from "./PageFrame.jsx";
import { SiteHeader } from "./SiteChrome.jsx";
import { isSupabaseConfigured, supabase } from "./supabase.js";
// import "./admin.css";
import "./published-article.css";

const BLOG_PAGE_STYLES = [
  { href: "/blogs/Blog-main.css" },
  { href: "/header-footer.css" },
];

const BLOG_POSTS_PER_PAGE = 9;

const BLOG_ARTICLE_STYLES = [
  { href: "/header-footer.css" },
  { href: "/blogs/style.css" },
];

/* ------------------------------------------------------------------ */
/* Article page settings (same look as digital-marketing-career-bba)   */
/* ------------------------------------------------------------------ */
const ARTICLE_AUTHOR = {
  name: "Content Expert",
  role: "Digital marketing and Tech Career Experts",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
};

// Set to false to hide the "Student Reviews" block under every article.
const SHOW_REVIEWS = true;

const REVIEW_SUMMARY = {
  score: "4.9",
  label: "Course Rating",
  bars: [
    ["5 ★", "88%"],
    ["4 ★", "9%"],
    ["3 ★", "2%"],
    ["2 ★", "1%"],
    ["1 ★", "0%"],
  ],
};

const REVIEWS = [
  {
    initials: "PR",
    name: "Priya Rajput",
    date: "November 2025",
    text: "Best digital marketing course I've found. Arjun explains everything with real examples and live account walkthroughs. Got a job at a digital agency within 2 months of completing this. Worth every rupee!",
    helpful: 142,
  },
  {
    initials: "SK",
    name: "Sanjay Kumar",
    date: "October 2025",
    text: "I run a small clothing business and this course completely changed how I approach online marketing. My Facebook ads are now profitable and organic traffic is up 300%. Highly practical content.",
    helpful: 88,
  },
  {
    initials: "NS",
    name: "Nisha Sharma",
    date: "October 2024",
    text: "The Google Ads section alone is worth 10x the price. Arjun goes deep into negative keywords, quality scores, and bidding strategies that nobody else teaches. I'm now managing ₹15L/month in ad spend.",
    helpful: 78,
  },
  {
    initials: "RG",
    name: "Rohit Gupta",
    date: "September 2024",
    text: "Completed 4 other marketing courses before this one and none came close. The projects are real — you actually launch campaigns and see results. Now freelancing at ₹80K/month.",
    helpful: 84,
  },
];

const CATEGORY_LABELS = {
  "digital-marketing": "Digital Marketing",
  "full-stack": "Full Stack Development",
};

function categoryLabel(category, categories = []) {
  return categories.find((item) => item.slug === category)?.name
    || CATEGORY_LABELS[category]
    || category?.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
    || "Blog";
}

const LEGACY_BLOG_PAGES = import.meta.glob("../pages/blogs/**/*.jsx");
const NON_ARTICLE_PAGES = new Set([
  "../pages/blogs/demo.jsx",
  "../pages/blogs/Digital-Marketing/digital-marketing-blog.jsx",
  "../pages/blogs/Digital-Marketing/header.jsx",
  "../pages/blogs/Fullstack-Developer/Full-stack-blog.jsx",
  "../pages/blogs/newhtml.jsx",
]);
const TITLE_ACRONYMS = new Set([
  "ai", "api", "bba", "bca", "css", "ecommerce", "git", "github", "hrm",
  "html", "js", "mern", "mongodb", "seo", "ppc", "vs",
]);

function titleFromSlug(slug) {
  return slug
    .split(/[-.]+/)
    .filter(Boolean)
    .map((word) => {
      if (word.toLowerCase() === "fullstack") return "Full Stack";
      if (word.toLowerCase() === "nodejs") return "Node.js";
      if (TITLE_ACRONYMS.has(word.toLowerCase())) {
        return word.toLowerCase() === "ecommerce" ? "E-Commerce" : word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export function HighlightedBlogTitle({ title }) {
  const firstSpace = title.search(/\s/);
  if (firstSpace === -1) return <span className="card-title__highlight">{title}</span>;

  return (
    <>
      <span className="card-title__highlight">{title.slice(0, firstSpace)}</span>
      {title.slice(firstSpace)}
    </>
  );
}

const LEGACY_BLOG_POSTS = Object.keys(LEGACY_BLOG_PAGES)
  .filter((modulePath) => !NON_ARTICLE_PAGES.has(modulePath))
  .map((modulePath) => {
    const legacyPath = modulePath.replace("../pages", "").replace(/\.jsx$/, "");
    const category = modulePath.includes("/Digital-Marketing/")
      ? "digital-marketing"
      : "full-stack";
    const slug = legacyPath.slice(legacyPath.lastIndexOf("/") + 1);

    return {
      slug,
      title: titleFromSlug(slug),
      category,
      legacyPath,
      cover_image_url: null,
      excerpt: "",
    };
  })
  .sort((first, second) => first.title.localeCompare(second.title));

function BlogLayout({
  title,
  description,
  canonical,
  extraHead = null,
  children,
  styles = BLOG_PAGE_STYLES,
  header = <SiteHeader />,
}) {
  return (
    <PageFrame
      styles={styles}
      scripts={[]}
      head={
        <>
          <title>{title}</title>
          {description && <meta name="description" content={description} />}
          {canonical && <link rel="canonical" href={canonical} />}
          <link rel="icon" href="/img/cos-white-logo2.png" type="image/webp" />
          {extraHead}
        </>
      }
    >
      {header}
      {children}
    </PageFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Markdown -> blocks                                                  */
/* ------------------------------------------------------------------ */
const HEADING_RE = /^(##|###)\s+(.+)$/;
const LIST_RE = /^([-*]|\d+\.)\s+(.+)$/;
const QUOTE_RE = /^>\s?(.*)$/;

// Removes **bold**, *italic* and [label](url) markers (used for headings / TOC text).
function stripMarkdown(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

function startsNewBlock(line) {
  return HEADING_RE.test(line) || LIST_RE.test(line) || QUOTE_RE.test(line);
}

function parseArticleContent(content) {
  const lines = content.split(/\r?\n/);
  const blocks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    const heading = line.match(HEADING_RE);
    if (heading) {
      blocks.push({
        type: heading[1] === "##" ? "heading" : "subheading",
        text: stripMarkdown(heading[2]),
      });
      index += 1;
      continue;
    }

    if (QUOTE_RE.test(line)) {
      const quote = [];
      while (index < lines.length && QUOTE_RE.test(lines[index].trim())) {
        quote.push(lines[index].trim().replace(QUOTE_RE, "$1"));
        index += 1;
      }
      blocks.push({ type: "quote", text: quote.join(" ").trim() });
      continue;
    }

    const listMatch = line.match(LIST_RE);
    if (listMatch) {
      const ordered = /^\d+\./.test(listMatch[1]);
      const items = [];
      while (index < lines.length) {
        const item = lines[index].trim().match(LIST_RE);
        if (!item || /^\d+\./.test(item[1]) !== ordered) break;
        items.push(item[2].trim());
        index += 1;
      }
      blocks.push({ type: ordered ? "ordered-list" : "list", items });
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsNewBlock(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join(" ") });
  }

  let headingIndex = 0;
  return blocks.map((block) => {
    if (block.type !== "heading" && block.type !== "subheading") return block;
    headingIndex += 1;
    const id = block.text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return { ...block, id: `${id || "section"}-${headingIndex}` };
  });
}

/* ------------------------------------------------------------------ */
/* Inline markdown: **bold**, *italic*, [text](link)                   */
/* Rendered as React elements (no innerHTML), so it stays safe.        */
/* ------------------------------------------------------------------ */
const INLINE_RE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;
const SAFE_HREF_RE = /^(?:\/(?!\/)|https?:\/\/|mailto:|tel:|#)/i;

function renderInline(text) {
  return text
    .split(INLINE_RE)
    .filter(Boolean)
    .map((part, i) => {
      if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{renderInline(part.slice(2, -2))}</strong>;
      }
      if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
        return <em key={i}>{renderInline(part.slice(1, -1))}</em>;
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const [, label, href] = link;
        if (!SAFE_HREF_RE.test(href)) return label; // blocks javascript: etc.
        if (href.startsWith("/")) {
          return (
            <Link key={i} to={href} className="bp-article-body-link">
              {label}
            </Link>
          );
        }
        const external = /^https?:\/\//i.test(href);
        return (
          <a
            key={i}
            href={href}
            className="bp-article-body-link"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        );
      }
      return part;
    });
}

const ARTICLE_HTML_TAGS = new Set([
    "p", "br", "strong", "b", "em", "i", "u", "s", "del",
    "h1", "h2", "h3", "h4", "ul", "ol", "li", "blockquote",
    "a", "img", "figure", "figcaption", "pre", "code", "hr",
    "div", "span", "table", "thead", "tbody", "tr", "th", "td",
]);
const BLOCKED_HTML_TAGS = new Set([
    "script", "style", "iframe", "object", "embed", "svg", "math",
    "form", "input", "button", "textarea", "select", "option",
]);
const HTML_CONTENT_RE = /<\/?(?:p|br|strong|b|em|i|h[1-4]|ul|ol|li|blockquote|a|img|figure|figcaption|pre|code|hr|div|span|table|thead|tbody|tr|th|td)\b/i;

function renderHtmlContent(content) {
    if (typeof DOMParser === "undefined") return null;

    const parsed = new DOMParser().parseFromString(content, "text/html");
    const headings = [];
    let headingIndex = 0;

    function renderNode(node, key) {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
      if (node.nodeType !== Node.ELEMENT_NODE) return null;

      const tag = node.tagName.toLowerCase();
      if (BLOCKED_HTML_TAGS.has(tag)) return null;

      const children = Array.from(node.childNodes)
        .map((child, index) => renderNode(child, `${key}-${index}`))
        .filter((child) => child !== null);

      if (tag === "img") {
        const src = node.getAttribute("src")?.trim() || "";
        if (!/^(https:\/\/|\/(?!\/))/i.test(src)) return null;
        return createElement("img", {
          key,
          src,
          alt: node.getAttribute("alt") || "",
          loading: "lazy",
        });
      }

      if (tag === "a") {
        const href = node.getAttribute("href")?.trim() || "";
        if (!SAFE_HREF_RE.test(href)) return children;
        const external = /^https?:\/\//i.test(href);
        const props = {
          key,
          className: "bp-article-body-link",
          ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
        };
        return href.startsWith("/") && !href.startsWith("//")
          ? createElement(Link, { ...props, to: href }, ...children)
          : createElement("a", { ...props, href }, ...children);
      }

      if (!ARTICLE_HTML_TAGS.has(tag)) return children;

      const isHeading = ["h1", "h2", "h3", "h4"].includes(tag);
      if (!isHeading) return createElement(tag, { key }, ...children);

      headingIndex += 1;
      const id = (node.textContent || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const heading = {
        id: `${id || "section"}-${headingIndex}`,
        text: stripMarkdown(node.textContent || ""),
        type: tag === "h3" || tag === "h4" ? "subheading" : "heading",
      };
      headings.push(heading);
      return createElement(tag === "h1" ? "h2" : tag, { key, id: heading.id }, ...children);
    }

    const nodes = Array.from(parsed.body.childNodes)
      .map((node, index) => renderNode(node, `html-${index}`))
      .filter((node) => node !== null);

    return { nodes, headings };
}

/* ------------------------------------------------------------------ */
/* Student reviews block (same markup as the static blog page)         */
/* ------------------------------------------------------------------ */
function BlogReviews() {
  return (
    <section className="reviews-section">
      <h2>Student Reviews</h2>
      <div className="rating-summary-wrapper">
        <div className="rating-badge-card">
          <div className="rating-score">{REVIEW_SUMMARY.score}</div>
          <div className="rating-stars">★★★★★</div>
          <div className="rating-label">{REVIEW_SUMMARY.label}</div>
        </div>
        <div className="breakdown-bars-container">
          {REVIEW_SUMMARY.bars.map(([label, percent]) => (
            <div className="bar-row" key={label}>
              <span className="star-label">{label}</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: percent }}></div>
              </div>
              <span className="percentage-label">{percent}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((review) => (
          <div className="review-item-card" key={review.name}>
            <div>
              <div className="user-profile-header">
                <div className="user-text-initials">{review.initials}</div>
                <div className="user-meta-info">
                  <h4>{review.name}</h4>
                  <div className="rating-stars">★★★★★</div>
                  <div className="review-date-stamp">{review.date}</div>
                </div>
              </div>
              <p className="review-body-text">{review.text}</p>
            </div>
            <div className="feedback-interaction-bar">
              <span>👍 {review.helpful} people found this helpful</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PublishedBlogCards({ category }) {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      if (!isSupabaseConfigured) {
        setStatus("unavailable");
        return;
      }

      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, slug, title, excerpt, cover_image_url, category, published_at")
        .eq("status", "published")
        .eq("category", category)
        .order("published_at", { ascending: false })
        .limit(6);

      if (!active) return;
      if (error) {
        setStatus("error");
        return;
      }

      setPosts(data || []);
      setStatus("ready");
    }

    loadPosts();
    return () => {
      active = false;
    };
  }, [category]);

  if (status === "loading" || (status === "ready" && posts.length === 0)) return null;
  if (status === "unavailable") {
    return <p className="published-blog-load-message" role="status">New articles are temporarily unavailable.</p>;
  }
  if (status === "error") {
    return <p className="published-blog-load-message" role="status">New articles couldn’t be loaded.</p>;
  }

  return posts.map((post) => (
    <Link
      className="blog-card blog-card-link"
      key={post.id}
      to={`/blogs/posts/${post.slug}`}
    >
      {post.cover_image_url ? (
        <img src={post.cover_image_url} alt={post.title} className="card-thumbnail" />
      ) : (
        <div className="published-blog-card__placeholder card-thumbnail" aria-hidden="true">
          COS
        </div>
      )}
      <div className="card-overlay">
        <h2 className="card-title">
          <HighlightedBlogTitle title={post.title} />
        </h2>
      </div>
    </Link>
  ));
}

export function PublishedBlogIndex() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      if (!isSupabaseConfigured) {
        setStatus("unavailable");
        return;
      }

      const [postsResult, categoriesResult] = await Promise.all([
        supabase
          .from("blog_posts")
          .select("id, slug, title, excerpt, cover_image_url, category, published_at")
          .eq("status", "published")
          .order("published_at", { ascending: false })
          .limit(100),
        supabase
          .from("blog_categories")
          .select("name, slug, sort_order")
          .order("sort_order", { ascending: true })
          .order("name", { ascending: true }),
      ]);

      if (!active) return;
      if (postsResult.error) {
        setStatus("error");
        return;
      }

      setPosts(postsResult.data || []);
      if (!categoriesResult.error) setCategories(categoriesResult.data || []);
      setStatus("ready");
    }

    loadPosts();
    return () => {
      active = false;
    };
  }, []);

  const visiblePosts = category === "all"
    ? [...posts, ...LEGACY_BLOG_POSTS.filter((legacyPost) =>
        !posts.some((post) => post.slug === legacyPost.slug)
      )]
    : [
        ...posts.filter((post) => post.category === category),
        ...LEGACY_BLOG_POSTS.filter((post) =>
          post.category === category && !posts.some((publishedPost) => publishedPost.slug === post.slug)
        ),
      ];

  const totalPages = Math.ceil(visiblePosts.length / BLOG_POSTS_PER_PAGE);
  const pagePosts = visiblePosts.slice(
    (currentPage - 1) * BLOG_POSTS_PER_PAGE,
    currentPage * BLOG_POSTS_PER_PAGE
  );
  const firstVisiblePost = (currentPage - 1) * BLOG_POSTS_PER_PAGE + 1;
  const lastVisiblePost = Math.min(currentPage * BLOG_POSTS_PER_PAGE, visiblePosts.length);
  const canonical = `${window.location.origin}/blogs`;
  return (
    <BlogLayout
      title="Blogs & Articles | Code Of School"
      description="Explore digital marketing and full stack development articles from Code Of School."
      canonical={canonical}
    >
      <main className="dashboard-container published-blog-index">
        <h1 className="blog-header">Blogs &amp; Articles</h1>
        <p className="published-blog-index__intro">
          Practical guides and insights from the Code Of School team.
        </p>

        <div className="filter-tags-cloud" aria-label="Filter blog articles">
          {[
            ["all", "All Articles"],
            ...categories.map((item) => [item.slug, item.name]),
          ].map(([value, label]) => (
            <button
              className={`tag-pill${category === value ? " active" : ""}`}
              key={value}
              onClick={() => {
                setCategory(value);
                setCurrentPage(1);
              }}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        {status === "loading" && <p className="published-blog-index__message">Loading new articles…</p>}
        {status === "error" && (
          <p className="published-blog-index__message" role="status">
            New articles couldn’t be loaded. Existing articles are still available below.
          </p>
        )}
        {visiblePosts.length > 0 && (
          <>
            <p className="results-counter">
              Showing {firstVisiblePost}–{lastVisiblePost} of {visiblePosts.length} articles
            </p>
            <div className="blog-grid">
              {pagePosts.map((post) => (
                <Link
                  className="blog-card blog-card-link published-blog-card"
                  key={post.id || `${post.category}-${post.slug}`}
                  to={post.legacyPath || `/blogs/posts/${post.slug}`}
                >
                  {post.cover_image_url ? (
                    <img src={post.cover_image_url} alt="" className="card-thumbnail" />
                  ) : (
                    <div className="published-blog-card__placeholder card-thumbnail" aria-hidden="true">
                      COS
                    </div>
                  )}
                  <div className="card-overlay">
                    <span className="published-blog-card__category">
                      {categoryLabel(post.category, categories)}
                    </span>
                    <h2 className="card-title">
                      <HighlightedBlogTitle title={post.title} />
                    </h2>
                    {/* {post.excerpt && <p className="published-blog-card__excerpt">{post.excerpt}</p>} */}
                  </div>
                </Link>
              ))}
            </div>
            {totalPages > 1 && (
              <nav className="blog-pagination" aria-label="Blog pages">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span aria-live="polite">Page {currentPage} of {totalPages}</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </main>
    </BlogLayout>
  );
}

export function PublishedBlogPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [tocOpen, setTocOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPost() {
      if (!isSupabaseConfigured) {
        setStatus("unavailable");
        return;
      }

      const { data, error } = await supabase
        .from("blog_posts")
        .select("slug, title, excerpt, content, cover_image_url, category, published_at")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (!active) return;
      if (error) {
        setErrorMessage(error.message);
        setStatus("error");
      } else if (!data) {
        setStatus("missing");
      } else {
        setPost(data);
        setTocOpen(false);
        setStatus("ready");
      }
    }

    loadPost();
    return () => {
      active = false;
    };
  }, [slug]);

  // Highlights the current section in the Table of Contents while scrolling.
  useEffect(() => {
    if (!post) return undefined;
    const headingEls = document.querySelectorAll(".bp-article-body h2[id], .bp-article-body h3[id]");
    if (!headingEls.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" }
    );
    headingEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post]);

  if (status !== "ready") {
    const message = {
      loading: "Loading article…",
      unavailable: "Articles are temporarily unavailable.",
      error: `We couldn’t load this article. ${errorMessage}`,
      missing: "This article could not be found.",
    }[status];

    return (
      <BlogLayout title="Blog Article | Code Of School" styles={BLOG_ARTICLE_STYLES}>
        <main className="published-article-state">
          <p>{message}</p>
          <Link to="/blogs">Back to blogs</Link>
        </main>
      </BlogLayout>
    );
  }

  const htmlContent = HTML_CONTENT_RE.test(post.content)
    ? renderHtmlContent(post.content)
    : null;
  const contentBlocks = htmlContent ? [] : parseArticleContent(post.content);
  const headings = htmlContent?.headings || contentBlocks.filter((block) =>
    block.type === "heading" || block.type === "subheading"
  );
  const publishedDate = new Date(post.published_at).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const canonical = `${window.location.origin}${location.pathname}`;

  const extraHead = (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Code Of School" />
      <meta property="og:title" content={post.title} />
      {post.excerpt && <meta property="og:description" content={post.excerpt} />}
      <meta property="og:type" content="article" />
      <meta property="og:url" content={canonical} />
      {post.cover_image_url && <meta property="og:image" content={post.cover_image_url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={post.title} />
      {post.excerpt && <meta name="twitter:description" content={post.excerpt} />}
      {post.cover_image_url && <meta name="twitter:image" content={post.cover_image_url} />}
    </>
  );

  return (
    <BlogLayout
      title={`${post.title} | Code Of School`}
      description={post.excerpt}
      canonical={canonical}
      extraHead={extraHead}
      styles={BLOG_ARTICLE_STYLES}
      header={null}
    >
      <main className="container published-article published-article--legacy">
        <SiteHeader />

        {/* ---------- Hero (same structure as the static blog) ---------- */}
        <section className="hero-wrapper published-article__hero">
          <div className="hero-left">
            <div className="meta-info">
              Articles • {categoryLabel(post.category)} • New Edition
            </div>
            <h1>{post.title}</h1>
            {post.excerpt && <h2 className="published-article__summary">{post.excerpt}</h2>}
            <span className="author-name">Published by Code Of School</span>
            <span
              className="publish-date"
              style={{ color: "#ccc", fontSize: "0.85rem", display: "block", marginTop: "4px" }}
            >
              {ARTICLE_AUTHOR.role}
            </span>
            <div className="author-section">
              <img className="author-avatar" src={ARTICLE_AUTHOR.avatar} alt="Author Profile" />
              <div className="author-details">
                <span className="author-name">by {ARTICLE_AUTHOR.name}</span>
                <span className="publish-date">{publishedDate}</span>
              </div>
            </div>
          </div>
          <div className="hero-right">
            {post.cover_image_url ? (
              <img className="hero-img" src={post.cover_image_url} alt={post.title} />
            ) : (
              <div className="hero-image-placeholder">Code Of School</div>
            )}
          </div>
        </section>

        {/* ---------- Table of contents + article body ---------- */}
        <section className={`bp-content-section${headings.length ? "" : " published-article__no-toc"}`}>
          {headings.length > 0 && (
            <div className="bp-toc-wrapper">
              <button
                className="bp-toc-toggle"
                id="bpTocToggle"
                type="button"
                aria-expanded={tocOpen}
                onClick={() => setTocOpen((open) => !open)}
              >
                <span>
                  <i className="fas fa-list-ul"></i>
                  {" Table of Contents"}
                </span>
                <i className="fas fa-chevron-down bp-toc-chevron"></i>
              </button>
              <aside className={`bp-toc-sidebar${tocOpen ? " bp-toc-open" : ""}`} id="bpTocSidebar">
                <div className="bp-toc-inner">
                  <h4 className="bp-toc-heading">
                    <i className="fas fa-list-ul"></i>
                    {" Table of Contents"}
                  </h4>
                  <ul className="bp-toc-list" id="bpTocList">
                    {headings.map((heading) => (
                      <li key={heading.id} style={heading.type === "subheading" ? { marginLeft: "12px" } : undefined}>
                        <a
                          href={`#${heading.id}`}
                          className={activeId === heading.id ? "active" : undefined}
                          onClick={() => setTocOpen(false)}
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          )}

          <div className="bp-article-body published-article__content">
            {htmlContent
              ? htmlContent.nodes
              : contentBlocks.map((block, index) => {
                  if (block.type === "heading") {
                    return <h2 id={block.id} key={block.id}>{renderInline(block.text)}</h2>;
                  }
                  if (block.type === "subheading") {
                    return <h3 id={block.id} key={block.id}>{renderInline(block.text)}</h3>;
                  }
                  if (block.type === "list" || block.type === "ordered-list") {
                    const List = block.type === "ordered-list" ? "ol" : "ul";
                    return (
                      <List key={`list-${index}`}>
                        {block.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{renderInline(item)}</li>
                        ))}
                      </List>
                    );
                  }
                  if (block.type === "quote") {
                    return <blockquote key={`quote-${index}`}>{renderInline(block.text)}</blockquote>;
                  }
                  return <p key={`paragraph-${index}`}>{renderInline(block.text)}</p>;
                })}
          </div>
        </section>

        {SHOW_REVIEWS && <BlogReviews />}
      </main>
    </BlogLayout>
  );
}