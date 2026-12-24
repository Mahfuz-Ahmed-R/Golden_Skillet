import Image from "next/image";
import Link from "next/link";
import { getAllPosts, type Post } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, type SlideItem } from "@/components/MotionPrimitives";

function minutes(post: Post): number {
  const m = post.recipe?.totalTime.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 999;
}

function RecipeCardTile({ post }: { post: Post }) {
  return (
    <article className="card recipe-tile">
      <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="tile-media" aria-label={post.title}>
        <Image src={post.image} alt={post.imageAlt} width={1200} height={800} />
        <span className="time-badge">{post.recipe?.totalTime ?? post.readTime}</span>
      </Link>
      <div className="card-body">
        <span className="card-cat">{post.category}</span>
        <h3>
          <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <div className="card-meta">
          {post.recipe ? `${post.recipe.servings} servings · Est. ${post.recipe.estimatedCostPerServing}/serving` : post.readTime}
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const bySlug = (slug: string) => posts.find((p) => p.slug === slug);
  const collage = [
    bySlug("pizza-beans-recipe-easy-cheesy-25-minutes"),
    bySlug("sheet-pan-hot-honey-salmon-bites"),
    bySlug("crispy-garlic-chili-oil-noodles-15-minutes"),
    bySlug("iced-strawberry-matcha-latte-at-home"),
  ].filter((p): p is Post => Boolean(p));
  const cover = bySlug("creamy-miso-butter-beans-recipe-20-minute-skillet") ?? posts[0];
  const times = posts.map(minutes).filter((t) => t < 999);
  const quickCount = times.filter((t) => t <= 30).length;
  const more = posts.filter((p) => p.slug !== cover.slug).slice(0, 9);
  const slides: SlideItem[] = (collage.length ? collage : posts.slice(0, 4)).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title.split("—")[0].split("(")[0].trim()} · ${post.recipe?.totalTime ?? post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));
  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero hero-lively">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                {SITE_CONFIG.niche} · {SITE_CONFIG.pinterest} on Pinterest
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>{SITE_CONFIG.heroTitle}</h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>
                Cheesy pizza beans, 15-minute chili noodles, hot honey salmon and
                cafe-style matcha — exact quantities, clear steps, print button on
                every recipe, and honest estimates instead of hype.
              </p>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.28s" }}>
                <input
                  type="search"
                  name="q"
                  placeholder="Search recipes — try beans, salmon, matcha..."
                  aria-label="Search recipes"
                />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <dl className="hero-stats fade-up" style={{ animationDelay: "0.34s" }} aria-label="Golden Skillet at a glance">
                <div><dt><CountUp target={posts.length} /></dt><dd>recipes</dd></div>
                <div><dt><CountUp target={SITE_CONFIG.categories.length} /></dt><dd>categories</dd></div>
                <div><dt>{Math.min(...times)}–{Math.max(...times)} min</dt><dd>total time range</dd></div>
                <div><dt><CountUp target={quickCount} /> of {posts.length}</dt><dd>ready in 30 min or less</dd></div>
              </dl>
            </div>

            <HeroSlideshow slides={slides} ariaLabel="Featured recipe photos" />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <article className="cover-feature">
            <Link href={`/${SITE_CONFIG.postRoute}/${cover.slug}`} className="cover-media">
              <Image src={cover.image} alt={cover.imageAlt} width={1400} height={900} />
              <span className="time-badge time-badge-lg">{cover.recipe?.totalTime}</span>
            </Link>
            <div className="cover-body">
              <p className="kicker">Cover recipe · {cover.category}</p>
              <h2>{cover.title}</h2>
              <p>{cover.excerpt} Miso, garlic and butter beans in one skillet — the
                kind of glossy, savoury dinner that makes a plain weeknight feel
                like a restaurant plate, with bread for swiping the sauce.</p>
              {cover.recipe && (
                <ul className="cover-facts">
                  <li><strong>{cover.recipe.prepTime}</strong> prep</li>
                  <li><strong>{cover.recipe.cookTime}</strong> cook</li>
                  <li><strong>{cover.recipe.servings}</strong> servings</li>
                  <li><strong>Est. {cover.recipe.estimatedCostPerServing}</strong> per serving</li>
                </ul>
              )}
              <Link href={`/${SITE_CONFIG.postRoute}/${cover.slug}`} className="btn-primary">
                Get the recipe →
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2>Browse by Category</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>View all {posts.length} recipes →</Link>
          </div>
          <div className="grid-cats grid-cats-img">
            {SITE_CONFIG.categories.map((cat) => {
              const inCat = posts.filter((p) => p.categorySlug === cat.slug);
              const img = inCat[0];
              return (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile cat-tile-img">
                  {img && <Image src={img.image} alt={img.imageAlt} width={700} height={450} />}
                  <span className="cat-tile-text">
                    <strong>{cat.name}</strong>
                    <span>{inCat.length} recipe{inCat.length === 1 ? "" : "s"} · from {Math.min(...inCat.map(minutes))} min</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>How Golden Skillet Recipes Work</h2>
          </div>
          <ol className="method-steps">
            <li>
              <span className="step-num">1</span>
              <h3>Pick by time</h3>
              <p>Every card shows total time up front — 5-minute matcha to a 40-minute crispy potato tray.</p>
            </li>
            <li>
              <span className="step-num">2</span>
              <h3>Scale the servings</h3>
              <p>Tap 1x, 2x or 3x on the recipe card and every ingredient quantity updates for your table.</p>
            </li>
            <li>
              <span className="step-num">3</span>
              <h3>Cook step by step</h3>
              <p>Check off ingredients and steps as you go, with exact minutes and temperatures in each step.</p>
            </li>
            <li>
              <span className="step-num">4</span>
              <h3>Print &amp; save</h3>
              <p>Print a clean recipe card, or save the Pin on Pinterest {SITE_CONFIG.pinterest} for next week.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <h2>More Recipes to Cook This Week</h2>
            <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
          </div>
          <div className="grid-3">
            {more.map((post) => (
              <RecipeCardTile key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pinterest-cta">
            <div>
              <p className="kicker">Save it for later</p>
              <h2>Follow Golden Skillet on Pinterest</h2>
              <p>
                New quick dinners, bean skillets, cozy soups and mocktails every
                day at <strong>{SITE_CONFIG.pinterest}</strong> — tap a Pin and
                land on the exact recipe, never a homepage.
              </p>
            </div>
            <a
              className="btn-primary btn-pin"
              href="https://www.pinterest.com/goldenskilletdaily/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow {SITE_CONFIG.pinterest}
            </a>
          </div>

          <div className="tool-box about-strip">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
              {SITE_CONFIG.aboutSummary} {SITE_CONFIG.honestyNote}
            </p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
