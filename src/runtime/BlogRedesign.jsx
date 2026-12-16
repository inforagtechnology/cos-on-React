import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase, isSupabaseConfigured } from "./supabase.js";
import "./blog-redesign.css";

export const postHref = (post) => post.legacyPath || `/blogs/posts/${post.slug}`;

function Cover({ post }) {
  return post.cover_image_url ? (
    <img src={post.cover_image_url} alt="" loading="lazy" />
  ) : (
    <div className="jm-cover-fallback" aria-hidden="true">{post.title}</div>
  );
}

/* Featured slider: first 5 posts, arrows, dots, auto-advance every 6s */
export function FeaturedSlider({ posts, labelFor }) {
  const items = posts.slice(0, 5);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (items.length < 2) return undefined;
    const timer = setInterval(() => setI((n) => (n + 1) % items.length), 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (!items.length) return null;
  const post = items[Math.min(i, items.length - 1)];
  const go = (step) => setI((n) => (n + step + items.length) % items.length);

  return (
    <section className="jm-hero" aria-label="Featured articles">
      <Link className="jm-hero__art" to={postHref(post)}><Cover post={post} /></Link>
      <div className="jm-hero__text">
        <span className="jm-chip">{labelFor(post.category)}</span>
        <h2><Link to={postHref(post)}>{post.title}</Link></h2>
        {post.excerpt && <p>{post.excerpt}</p>}
        <Link className="jm-readmore" to={postHref(post)}>Read article</Link>
      </div>
      {items.length > 1 && (
        <>
          <button type="button" className="jm-arrow jm-arrow--l" onClick={() => go(-1)} aria-label="Previous article">‹</button>
          <button type="button" className="jm-arrow jm-arrow--r" onClick={() => go(1)} aria-label="Next article">›</button>
          <div className="jm-dots">
            {items.map((item, n) => (
              <button
                type="button"
                key={item.slug}
                className={n === i ? "on" : ""}
                onClick={() => setI(n)}
                aria-label={`Show article ${n + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/* Category tabs above a three-card panel */
export function CategoryPanel({ tabs, value, onChange, posts, labelFor }) {
  return (
    <section className="jm-tabs-wrap">
      <div className="jm-tabs" role="tablist" aria-label="Article categories">
        {tabs.map(([slug, name], n) => (
          <button
            type="button"
            role="tab"
            aria-selected={value === slug}
            className={`jm-tab jm-tab--${n % 4}${value === slug ? " on" : ""}`}
            key={slug}
            onClick={() => onChange(slug)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="jm-panel">
        {posts.length === 0 && <p className="jm-empty">No articles in this category yet.</p>}
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.id || post.slug} post={post} label={labelFor(post.category)} />
        ))}
      </div>
    </section>
  );
}

export function PostCard({ post, label, big = false }) {
  return (
    <Link className={`jm-card${big ? " jm-card--big" : ""}`} to={postHref(post)}>
      <div className="jm-card__img"><Cover post={post} /></div>
      <div className="jm-card__body">
        <h3>{post.title}</h3>
        {big && post.excerpt && <p>{post.excerpt}</p>}
        <span className="jm-chip">{label}</span>
      </div>
    </Link>
  );
}

/* "Other articles" list for the article sidebar */
export function RelatedArticles({ category, slug }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;
    let active = true;
    supabase
      .from("blog_posts")
      .select("id, slug, title, cover_image_url, published_at")
      .eq("status", "published")
      .eq("category", category)
      .neq("slug", slug)
      .order("published_at", { ascending: false })
      .limit(4)
      .then(({ data }) => active && setItems(data || []));
    return () => { active = false; };
  }, [category, slug]);

  if (!items.length) return null;
  return (
    <nav className="jm-related" aria-label="Other articles">
      <h6>Other articles</h6>
      {items.map((post) => (
        <Link key={post.id} to={`/blogs/posts/${post.slug}`}>
          {post.cover_image_url ? <img src={post.cover_image_url} alt="" loading="lazy" /> : <i />}
          <span>
             {post.title}
            <small>{new Date(post.published_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</small> 
          </span>
        </Link>
      ))}
    </nav>
  );
}