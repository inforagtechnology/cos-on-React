import PageFrame from "@/runtime/PageFrame.jsx";
import { Link } from "react-router-dom";

// Converted from blogs/Digital-Marketing/affiliate-marketing-guide.html
const styles = [{ href: "/header-footer.css" }, { href: "/blogs/style.css" }];
const scripts = [{ src: "/blogs/script.js", names: {"fn":[],"vars":[],"lex":[],"consts":[]} }, { src: "/blogs/blogs-header.js", names: {"fn":["showCourseList"],"vars":[],"lex":["faqs"],"consts":["faqs"]} }];

export default function Page() {
  return (
    <PageFrame
      styles={styles}
      scripts={scripts}
      head={
        <>
          <title>What Is Affiliate Marketing? A Complete Beginner's Guide</title>
          <meta name="description" content="Discover what affiliate marketing is and how it works in India. Code Of School offers the best digital marketing course in Indore to master all digital channels." />
          <meta name="keywords" content={"What Is Affiliate Marketing, Best Digital Marketing Course in Indore, Affiliate Marketing India, Code Of School Indore, Affiliate Marketing Career India, How Affiliate Marketing Works, Affiliate Marketing for Beginners India, Digital Marketing Career Indore, Earn Money Affiliate Marketing India, Affiliate Marketing Guide India\n"} />
          <meta name="robots" content="index, follow" />
          <meta name="author" content="Code Of School" />
          <meta property="og:title" content={"What Is Affiliate Marketing? A Complete Beginner's Guide"} />
          <meta property="og:description" content="Discover what affiliate marketing is and how it works in India. Code Of School offers the best digital marketing course in Indore to master all digital channels." />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={"What Is Affiliate Marketing? A Complete Beginner's Guide"} />
          <meta name="twitter:description" content="Discover what affiliate marketing is and how it works in India. Code Of School offers the best digital marketing course in Indore to master all digital channels." />
          <link rel="icon" href="../../img/cos-white-logo2.png" type="image/webp" />
        </>
      }
    >
      <div className="container">
        <header>
          <nav>
            <div className="nav-image">
              <Link to="/">
                <img src="/img/g2.png" alt="Company Logo" />
              </Link>
            </div>
            {" "}
            <div className="nav-pg">
              <ul className="nav-page">
                <li>
                  <Link to="/">
                    Home
                  </Link>
                </li>
                {" "}
                <li>
                  <Link to="/about-us.html">
                    About Us
                  </Link>
                </li>
                {" "}
                <li>
                  <Link to="/course.html" id="courses-link">
                    Courses ▼
                  </Link>
                </li>
                {" "}
                <li>
                  <Link to="/placement.html">
                    Our Placements
                  </Link>
                </li>
                {" "}
                <li>
                  <Link to="/contact-us.html">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            {" "}
            <div className="nav-but">
              <a href="tel:+919977723584" className="call-btn">
                {" "}
                <i className="fa-solid fa-phone"></i>
                {" Enroll Now "}
              </a>
            </div>
            {" "}
            <div className="hamburger-menu" id="hamburger-icon">
              {" ☰ "}
            </div>
          </nav>
        </header>
        {" "}
        <div className="dropdown-panel" id="dropdown-panel">
          <ul className="categories" id="category-list">
            <li data-category="all">
              All
            </li>
            {" "}
            <li data-category="web">
              Web Dev
            </li>
            {" "}
            <li data-category="language">
              Languages
            </li>
            {" "}
            <li data-category="app">
              Mobile.Dev
            </li>
            {" "}
            <li data-category="ai">
              {"Data & AI"}
            </li>
            {" "}
            <li data-category="other">
              Other
            </li>
          </ul>
          {" "}
          <ul className="courses" id="course-list"></ul>
        </div>
        {" "}
        <div className="mobile-nav-overlay" id="mobile-nav-overlay">
          <div className="close-btn" id="close-mobile-nav">
            ×
          </div>
          {" "}
          <ul className="mobile-nav-page">
            <li>
              <Link to="/">
                Home
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/about-us.html">
                About Us
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/course.html" id="mobile-courses-link">
                Courses ▼
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/placement.html">
                Our Placements
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/contact-us.html">
                Contact Us
              </Link>
            </li>
          </ul>
          {" "}
          <div className="mobile-nav-button">
            <a href="tel:+919977723584" className="call-btn">
              {" "}
              <i className="fa-solid fa-phone"></i>
              {" Enroll Now "}
            </a>
          </div>
        </div>
        {" "}
        <div className="dropdown-panel" id="dropdown-panel">
          <ul className="categories" id="category-list">
            <li data-category="web">
              Web Dev
            </li>
            {" "}
            <li data-category="data">
              Data Science
            </li>
            {" "}
            <li data-category="design">
              Design
            </li>
            {" "}
            <li data-category="marketing">
              Marketing
            </li>
          </ul>
          {" "}
          <ul className="courses" id="course-list"></ul>
        </div>
        {" "}
        <div className="mobile-nav-overlay" id="mobile-nav-overlay">
          <div className="close-btn" id="close-mobile-nav">
            ×
          </div>
          {" "}
          <ul className="mobile-nav-page">
            <li>
              <Link to="/">
                Home
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/about-us.html">
                About Us
              </Link>
            </li>
            {" "}
            <li>
              <Link to="/contact-us.html">
                Contact Us
              </Link>
            </li>
            {" "}
            <li>
              <a href="#" id="mobile-courses-link">
                Courses ▼
              </a>
            </li>
            {" "}
            <li>
              <a href="placement.html">
                Our Placements
              </a>
            </li>
          </ul>
          {" "}
          <div className="mobile-nav-button">
            <a href="tel:+919977723584" className="call-btn">
              {" "}
              <i className="fa-solid fa-phone"></i>
              {" Enroll Now "}
            </a>
          </div>
        </div>
        {" "}
        {" "}
        <div className="hero-wrapper">
          {" "}
          <div className="hero-left">
            <div className="meta-info">
              Articles • Freshers Guide • New Edition
            </div>
            {" "}
            <h1>
              {"People Are Earning Money Online While They Sleep: Here Is the Marketing Model That Makes It Possible "}
            </h1>
            {" "}
            <span className="author-name">
              Published by Code Of School
            </span>
            {" "}
            <span className="publish-date" style={{ color: "#ccc", fontSize: "0.85rem", display: "block", marginTop: "4px" }}>
              {"Digital marketing and Tech Career Experts "}
            </span>
            {" "}
            <div className="author-section">
              {" "}
              <img className="author-avatar" src={"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"} alt="Author Profile" />
              {" "}
              <div className="author-details">
                <span className="author-name">
                  by Content Expert
                </span>
                {" "}
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="hero-right">
            {" "}
            <img className="hero-img" src="../../img/course_img/Marketing is all about offering solutions!.jpeg" alt="Best digital marketing course in Indore" />
          </div>
        </div>
        {" "}
        {" "}
        <section className="bp-content-section">
          {" "}
          <div className="bp-toc-wrapper">
            {" "}
            <button className="bp-toc-toggle" id="bpTocToggle" aria-expanded="false">
              <span>
                <i className="fas fa-list-ul"></i>
                {" Table of Contents"}
              </span>
              {" "}
              <i className="fas fa-chevron-down bp-toc-chevron"></i>
            </button>
            {" "}
            {" "}
            <aside className="bp-toc-sidebar" id="bpTocSidebar">
              <div className="bp-toc-inner">
                <h4 className="bp-toc-heading">
                  <i className="fas fa-list-ul"></i>
                  {" Table of Contents"}
                </h4>
                {" "}
                <ul className="bp-toc-list" id="bpTocList"></ul>
              </div>
            </aside>
          </div>
          {" "}
          {" "}
          {" "}
          <div className="bp-article-body">
            <p>
              {"Here is a concept that sounds almost too good to be true until you understand how it actually works. "}
            </p>
            {" "}
            <p>
              {" Someone writes a blog post about the best laptops for students. At the bottom of every laptop they recommend, there is a link. A reader clicks that link, lands on an e-commerce site, and buys the laptop. The blogger earns a commission. They did not manufacture the laptop. They did not handle shipping or customer service. They did not even know the buyer existed. But they earned money from the sale because they connected a buyer to a seller at exactly the right moment. "}
            </p>
            {" "}
            <p>
              {" That is affiliate marketing. And it is one of the most fascinating, most scalable, and most misunderstood models in the entire digital marketing landscape. "}
            </p>
            {" "}
            <p>
              {" At "}
              <strong>
                Code Of School
              </strong>
              {" , affiliate marketing is part of what we teach in the "}
              <Link to="/course.html" className="bp-article-body-link">
                best digital marketing course in Indore
              </Link>
              {" because understanding how digital revenue models work is essential for any digital marketer who wants to genuinely understand the industry they are entering. "}
            </p>
            {" "}
            <h2>
              What Affiliate Marketing Actually Is
            </h2>
            {" "}
            <p>
              {" Affiliate marketing is a performance-based marketing model where an individual or company, called an affiliate, earns a commission for promoting another company's products or services and driving a specific action, usually a sale, a sign-up, or a lead. "}
            </p>
            {" "}
            <p>
              {" The three parties involved in every affiliate marketing arrangement are straight forward. "}
            </p>
            {" "}
            <p>
              <strong>
                The merchant
              </strong>
              {" is the business that owns the product or service being promoted. They create an affiliate program, set the commission structure, and pay affiliates for the results they deliver. "}
            </p>
            {" "}
            <p>
              <strong>
                The affiliate
              </strong>
              {" is the person or company that promotes the merchant's products to their audience. The affiliate earns a commission every time someone they referred completes the desired action. Affiliates can be bloggers, YouTubers, social media influencers, email newsletter writers, comparison website operators, or any content creator with an audience. "}
            </p>
            {" "}
            <p>
              <strong>
                The customers
              </strong>
              {" is the person who clicks the affiliate's link, lands on the merchant's website, and completes a purchase or other action. The customer often has no idea that an affiliate arrangement exists. From their perspective, they simply followed a recommendation and made a purchase. "}
            </p>
            {" "}
            <p>
              {" The mechanics are tracked through unique affiliate links. Every affiliate receives a unique URL that identifies them as the source of traffic. When a customer clicks that link and completes a purchase within a defined tracking window, the sale is attributed to the affiliate and the commission is paid. "}
            </p>
            {" "}
            <h2>
              The Different Types of Affiliate Marketing
            </h2>
            {" "}
            <p>
              {" Affiliate marketing is not one single model. It operates across several different structures that define when and how affiliates earn. "}
            </p>
            {" "}
            <p>
              <strong>
                Pay per sale
              </strong>
              {" is the most common model. The affiliate earns a commission when a referred customer completes a purchase. Commission rates vary enormously depending on the product, the industry, and the merchant's margin, from one or two percent on physical products to forty or fifty percent on digital products and software. "}
            </p>
            {" "}
            <p>
              <strong>
                Pay per lead
              </strong>
              {" pays affiliates when a referred visitor completes a specific action that does not involve a sale, such as filling out a contact form, signing up for a free trial, downloading an ebook, or registering for a webinar. This model is common in industries like finance, insurance, and education where the sales cycle is long and leads are valuable. "}
            </p>
            {" "}
            <p>
              <strong>
                Pay per click
              </strong>
              {" pays affiliates based on the volume of traffic they drive to the merchant's site, regardless of what that traffic does after it arrives. This model is less common because it incentivises quantity of traffic over quality. "}
            </p>
            {" "}
            <p>
              <strong>
                Recurring commissions
              </strong>
              {" are particularly popular in the software as a service space. An affiliate who refers a customer to a subscription product earns a commission not just on the initial sale but on every renewal payment as long as the customer remains subscribed. This creates genuinely passive income streams for affiliates with strong content. "}
            </p>
            {" "}
            <h2>
              How Affiliates Actually Promote Products
            </h2>
            {" "}
            <p>
              {" The channels and methods that affiliates use to promote products are as varied as digital marketing itself. "}
            </p>
            {" "}
            <p>
              <strong>
                Content marketing and SEO
              </strong>
              {" is the most sustainable affiliate marketing approach. Affiliates create high-quality blog posts, comparison articles, product reviews, how-to guides, and resource lists that rank in search engines and attract readers who are actively researching a purchase. When those readers click affiliate links and buy, the affiliate earns commissions. The initial content investment continues to generate revenue for months or years after publication. "}
            </p>
            {" "}
            <p>
              <strong>
                YouTube and video content
              </strong>
              {" is a powerful channel for affiliate marketing, particularly for product reviews, unboxing videos, tutorials, and comparison content. YouTube videos can rank in both YouTube search and Google search, giving affiliates significant organic reach. "}
            </p>
            {" "}
            <p>
              <strong>
                Email marketing
              </strong>
              {" allows affiliates with established email lists to recommend products directly to subscribers who trust their recommendations. Email affiliate promotions tend to convert at higher rates than cold traffic because the audience relationship is already warm. "}
            </p>
            {" "}
            <p>
              <strong>
                Social media
              </strong>
              {" is used by influencers and content creators to share affiliate links through posts, stories, and direct recommendations. The conversion rates from social media depend heavily on the alignment between the audience and the product being recommended. "}
            </p>
            {" "}
            <p>
              <strong>
                Paid advertising
              </strong>
              {" is used by experienced affiliates who understand how to run profitable ad campaigns that generate more commission revenue than the advertising cost. This approach requires significant expertise and capital but can scale much faster than organic content approaches. "}
            </p>
            {" "}
            <h2>
              Why Affiliate Marketing Matters for Digital Marketers
            </h2>
            {" "}
            <p>
              {" Here is why understanding affiliate marketing is genuinely important even for digital marketers who will never build an affiliate business of their own. "}
            </p>
            {" "}
            <p>
              {" Affiliate marketing is how a significant portion of online revenue flows in India and globally. Many of the websites, YouTube channels, and email newsletters that you consume daily are monetised through affiliate arrangements. Understanding this model helps digital marketers understand the digital economy more completely. "}
            </p>
            {" "}
            <p>
              {" For brands and merchants, managing an affiliate program is a legitimate digital marketing function. Companies with affiliate programs need people who can recruit affiliates, manage relationships, track performance, optimise commission structures, and ensure brand standards are maintained across all affiliate-generated content. "}
            </p>
            {" "}
            <p>
              {" For freelancers and independent digital marketers, building affiliate income streams alongside client work is a practical way to create revenue that is not dependent on a single client relationship. A well-built affiliate content site or email newsletter can generate consistent income with limited ongoing maintenance. "}
            </p>
            {" "}
            <p>
              {" And for students entering the digital marketing industry, understanding affiliate marketing rounds out your knowledge of how the digital economy actually works. The "}
              <Link to="/" className="bp-article-body-link">
                best digital marketing course in Indore
              </Link>
              {" covers affiliate marketing as part of a comprehensive understanding of all the revenue models that digital marketing practitioners encounter. "}
            </p>
            {" "}
            <h2>
              The Skills That Make Affiliate Marketing Successful
            </h2>
            {" "}
            <p>
              {" Affiliate marketing is not passive income from day one. Building a successful affiliate marketing practice requires genuine skills and consistent effort, particularly in the early stages. "}
            </p>
            {" "}
            <p>
              <strong>
                Content creation and SEO
              </strong>
              {" are the foundation of most successful affiliate marketing businesses. Creating content that ranks in search engines and genuinely helps readers make informed decisions is the most reliable path to sustainable affiliate revenue. "}
            </p>
            {" "}
            <p>
              <strong>
                Audience building
              </strong>
              {" matters because affiliate marketing is fundamentally a trust business. People buy through affiliate recommendations when they trust the person making the recommendation. Building an audience that trusts your judgment takes time, consistency, and a genuine commitment to providing value before asking for anything. "}
            </p>
            {" "}
            <p>
              <strong>
                Analytics and tracking
              </strong>
              {" are essential for understanding which content is driving conversions, which products resonate with your audience, and how to optimise your approach over time. Successful affiliates are data-driven about what works. "}
            </p>
            {" "}
            <p>
              <strong>
                Copywriting
              </strong>
              {" is the skill that turns readers into buyers. The ability to write product descriptions, comparison tables, and calls to action that are honest, compelling, and conversion-focused is what separates affiliates who earn well from those who generate lots of traffic but few sales. "}
            </p>
            {" "}
            <p>
              <strong>
                Platform and tool knowledge
              </strong>
              {" matters because managing affiliate links, tracking performance, and building the websites or email lists that serve as your promotion channels all require specific technical capabilities. "}
            </p>
            {" "}
            <h2>
              Affiliate Marketing in India
            </h2>
            {" "}
            <p>
              {" The affiliate marketing ecosystem in India is growing rapidly alongside the broader e-commerce and digital economy. "}
            </p>
            {" "}
            <p>
              {" Major platforms like Amazon India, Flipkart, Meesho, and hundreds of SaaS companies and digital product creators operate affiliate programs that pay Indian affiliates competitive commissions. The combination of India's growing internet user base, expanding e-commerce market, and increasing comfort with online purchasing is creating more affiliate marketing opportunities than ever before. "}
            </p>
            {" "}
            <p>
              {" Indian content creators in niches like personal finance, technology, education, fitness, and lifestyle are building substantial affiliate income streams alongside their primary careers. And for digital marketers with strong content and SEO skills, affiliate marketing represents a genuine opportunity to build income that scales beyond the hours they work. "}
            </p>
            {" "}
            <h2>
              How Code Of School Covers Affiliate Marketing
            </h2>
            {" "}
            <p>
              {" At "}
              <strong>
                Code Of School
              </strong>
              {" , the "}
              <Link to="/course.html" className="bp-article-body-link">
                best digital marketing course in Indore
              </Link>
              {" covers affiliate marketing as part of a complete understanding of how digital revenue models work and how brands manage their affiliate programs. "}
            </p>
            {" "}
            <p>
              {" Students learn the mechanics of affiliate tracking, how to evaluate affiliate programs, how to build content strategies that support affiliate goals, and how to analyse performance data to optimise affiliate campaigns. They also learn how to approach affiliate marketing ethically, with transparency and genuine value creation at the centre of every recommendation. "}
            </p>
            {" "}
            <p>
              {" The "}
              <Link to="/course.html" className="bp-article-body-link">
                best digital marketing course in Indore
              </Link>
              {" at "}
              <strong>
                Code Of School
              </strong>
              {" prepares students not just to execute individual digital marketing tactics but to understand the complete digital ecosystem, including the affiliate relationships that drive significant portions of online commerce. "}
            </p>
            {" "}
            <p>
              {" If you want to understand digital marketing in its entirety, including the models that power some of the most profitable online businesses in India, the "}
              <Link to="/course.html" className="bp-article-body-link">
                best digital marketing course in Indore
              </Link>
              {" at "}
              <strong>
                Code Of School
              </strong>
              {" is where that complete education begins. "}
            </p>
            {" "}
            <p>
              {" Affiliate marketing is not a shortcut to passive income. It is a legitimate and sophisticated marketing model that rewards the same things every other form of digital marketing rewards, quality content, genuine audience relationships, and smart data-driven decisions. "}
            </p>
            {" "}
            <p>
              {" At "}
              <strong>
                Code Of School
              </strong>
              {" , we teach all of it. "}
            </p>
            {" "}
            <p>
              <em>
                Published by Code of School, Empowering the next generation of digital marketers and full-stack developers.
              </em>
            </p>
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="reviews-section">
          <h2>
            Student Reviews
          </h2>
          {" "}
          <div className="rating-summary-wrapper">
            <div className="rating-badge-card">
              <div className="rating-score">
                4.9
              </div>
              {" "}
              <div className="rating-stars">
                ★★★★★
              </div>
              {" "}
              <div className="rating-label">
                Course Rating
              </div>
            </div>
            {" "}
            <div className="breakdown-bars-container">
              <div className="bar-row">
                <span className="star-label">
                  5 ★
                </span>
                {" "}
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "88%" }}></div>
                </div>
                {" "}
                <span className="percentage-label">
                  88%
                </span>
              </div>
              {" "}
              <div className="bar-row">
                <span className="star-label">
                  4 ★
                </span>
                {" "}
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "9%" }}></div>
                </div>
                {" "}
                <span className="percentage-label">
                  9%
                </span>
              </div>
              {" "}
              <div className="bar-row">
                <span className="star-label">
                  3 ★
                </span>
                {" "}
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "2%" }}></div>
                </div>
                {" "}
                <span className="percentage-label">
                  2%
                </span>
              </div>
              {" "}
              <div className="bar-row">
                <span className="star-label">
                  2 ★
                </span>
                {" "}
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "1%" }}></div>
                </div>
                {" "}
                <span className="percentage-label">
                  1%
                </span>
              </div>
              {" "}
              <div className="bar-row">
                <span className="star-label">
                  1 ★
                </span>
                {" "}
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: "0%" }}></div>
                </div>
                {" "}
                <span className="percentage-label">
                  0%
                </span>
              </div>
            </div>
          </div>
          {" "}
          <div className="reviews-grid">
            <div className="review-item-card">
              <div>
                <div className="user-profile-header">
                  <div className="user-text-initials">
                    PR
                  </div>
                  {" "}
                  <div className="user-meta-info">
                    <h4>
                      Priya Rajput
                    </h4>
                    {" "}
                    <div className="rating-stars">
                      ★★★★★
                    </div>
                    {" "}
                    <div className="review-date-stamp">
                      November 2025
                    </div>
                  </div>
                </div>
                {" "}
                <p className="review-body-text">
                  Best digital marketing course I've found. Arjun explains everything with real examples and live account walkthroughs. Got a job at a digital agency within 2 months of completing this. Worth every rupee!
                </p>
              </div>
              {" "}
              <div className="feedback-interaction-bar">
                <span>
                  👍 142 people found this helpful
                </span>
              </div>
            </div>
            {" "}
            <div className="review-item-card">
              <div>
                <div className="user-profile-header">
                  <div className="user-text-initials">
                    SK
                  </div>
                  {" "}
                  <div className="user-meta-info">
                    <h4>
                      Sanjay Kumar
                    </h4>
                    {" "}
                    <div className="rating-stars">
                      ★★★★★
                    </div>
                    {" "}
                    <div className="review-date-stamp">
                      October 2025
                    </div>
                  </div>
                </div>
                {" "}
                <p className="review-body-text">
                  I run a small clothing business and this course completely changed how I approach online marketing. My Facebook ads are now profitable and organic traffic is up 300%. Highly practical content.
                </p>
              </div>
              {" "}
              <div className="feedback-interaction-bar">
                <span>
                  👍 88 people found this helpful
                </span>
              </div>
            </div>
            {" "}
            <div className="review-item-card">
              <div>
                <div className="user-profile-header">
                  <div className="user-text-initials">
                    NS
                  </div>
                  {" "}
                  <div className="user-meta-info">
                    <h4>
                      Nisha Sharma
                    </h4>
                    {" "}
                    <div className="rating-stars">
                      ★★★★★
                    </div>
                    {" "}
                    <div className="review-date-stamp">
                      October 2024
                    </div>
                  </div>
                </div>
                {" "}
                <p className="review-body-text">
                  The Google Ads section alone is worth 10x the price. Arjun goes deep into negative keywords, quality scores, and bidding strategies that nobody else teaches. I'm now managing ₹15L/month in ad spend.
                </p>
              </div>
              {" "}
              <div className="feedback-interaction-bar">
                <span>
                  👍 78 people found this helpful
                </span>
              </div>
            </div>
            {" "}
            <div className="review-item-card">
              <div>
                <div className="user-profile-header">
                  <div className="user-text-initials">
                    RG
                  </div>
                  {" "}
                  <div className="user-meta-info">
                    <h4>
                      Rohit Gupta
                    </h4>
                    {" "}
                    <div className="rating-stars">
                      ★★★★★
                    </div>
                    {" "}
                    <div className="review-date-stamp">
                      September 2024
                    </div>
                  </div>
                </div>
                {" "}
                <p className="review-body-text">
                  Completed 4 other marketing courses before this one and none came close. The projects are real — you actually launch campaigns and see results. Now freelancing at ₹80K/month.
                </p>
              </div>
              {" "}
              <div className="feedback-interaction-bar">
                <span>
                  👍 84 people found this helpful
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
      {" "}
      {" "}
      <footer>
        <div className="footer-partone">
          {" "}
          <div className="footer-inforag">
            <div className="footer-image">
              <Link to="/">
                {" "}
                <img src="/img/g2.png" alt="Code of School Logo" />
              </Link>
            </div>
            {" "}
            <div className="footer-dis">
              <p>
                Code of School empowers future tech innovators through hands-on training in coding, data science, AI, and full-stack development. Our practical, industry-driven curriculum ensures students gain job-ready skills and real-world project experience.
              </p>
            </div>
            {" "}
            <div className="footer-log">
              <div className="logo-box">
                <img src="../../img/course_img/cmmi-removebg-preview-3.png" alt="CMMI" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="../../img/course_img/iso-final-removebg-preview-1.png" alt="ISO" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="../../img/course_img/iso-removebg-preview-1.png" alt="ISO" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="../../img/course_img/msme-removebg-preview.png" alt="MSME" />
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="footer-quicklink">
            <ul>
              <h3 id="heading">
                Quick Links
              </h3>
              {" "}
              <li>
                <Link to="/">
                  Home
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/about-us.html">
                  About Us
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/contact-us.html">
                  Courses
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/placement.html">
                  Our Placement
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/contact-us.html">
                  Contact Us
                </Link>
              </li>
              {" "}
              <li>
                <h3>
                  {"Legal & Info"}
                </h3>
              </li>
              {" "}
              <li>
                <Link to="/Frequently-asked-questions.html">
                  FAQ
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/privacy-policy.html">
                  Privacy Policy
                </Link>
              </li>
              {" "}
              <li>
                <Link to="/termsandcondition.html">
                  {"Terms & Conditions"}
                </Link>
              </li>
            </ul>
          </div>
          {" "}
          {" "}
          <div className="footer-contact">
            <h3 id="heading-three">
              Connect With Us
            </h3>
            {" "}
            <div className="footer-contact-loc">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"></path>
                </svg>
              </div>
              {" "}
              <div className="footer-contact-location">
                <a href={"https://www.google.com/maps/place/Code+Of+School/@22.7247256,75.8354956,13z/data=!4m10!1m2!2m1!1scode+of+school+indore!3m6!1s0x3962fd45228527cb:0x7622cac56fecc69d!8m2!3d22.7495525!4d75.8956164!15sChVjb2RlIG9mIHNjaG9vbCBpbmRvcmWSARtzb2Z0d2FyZV90cmFpbmluZ19pbnN0aXR1dGXgAQA!16s%2Fg%2F11xp6pw1j6?entry=ttu&g_ep=EgoyMDI2MDQxMy4wIKXMDSoASAFQAw%3D%3D"} target="_blank">
                  {" "}
                  <b>
                    Head Office (Indore):
                  </b>
                  {" Office No. 421 Fourth Floor, Shagun Tower, Rasoma Square, Vijay Nagar, Ratna Lok Colony, Indore, MP 452010 "}
                </a>
              </div>
            </div>
            {" "}
            <div className="footer-contact-phoneno">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"></path>
                </svg>
              </div>
              {" "}
              <div className="contact-no">
                <ul className="phone-list">
                  <li>
                    <a href="tel:9977723584">
                      +91 9977-723-584 ,
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href="tel:9165234695">
                      +91 9165-234-695
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="footer-contact-loc">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"></path>
                </svg>
              </div>
              {" "}
              <div className="footer-contact-location">
                <a href={"https://www.google.com/maps/place/SBI+Branch+Seoni+Malwa/@22.456887,77.4745115,17z/data=!3m1!4b1!4m6!3m5!1s0x397d951da2d23db9:0xb53e632f76801d6f!8m2!3d22.456887!4d77.4745115!16s%2Fg%2F11pv83p_36?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"} target="_blank">
                  {" "}
                  <b>
                    Second Branch (Seoni Malwa):
                  </b>
                  {" Main Road, above SBI Main Branch, near Geeta Talkies, Seoni Malwa. MP 461223 "}
                </a>
              </div>
            </div>
            {" "}
            <div className="footer-contact-phoneno">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"></path>
                </svg>
              </div>
              {" "}
              <div className="contact-no">
                <ul className="phone-list">
                  <li>
                    <a href="tel:6263945418">
                      +91 6263-945-418 ,
                    </a>
                  </li>
                  {" "}
                  <li>
                    <a href="tel:9977723584">
                      {"+91 9977-723-584 "}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="footer-contact-loc">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"></path>
                </svg>
              </div>
              {" "}
              <div className="footer-contact-location">
                <a href={"https://www.google.com/maps/place/CANARA+BANK+-+INDORE+PALASIA+POINT/@22.7229014,75.8875932,20.5z/data=!4m7!3m6!1s0x3962fd4ea8f55ef5:0xc0faeb545450efb5!4b1!8m2!3d22.7230581!4d75.8878384!16s%2Fg%2F1q62fh6ws?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D"} target="_blank">
                  {" "}
                  <b>
                    Third Branch (Indore):
                  </b>
                  {"Office No.104 , Day Tower , Above Canara bank, Behind Shekhar central , Palasia Square Indore "}
                </a>
              </div>
            </div>
            {" "}
            <div className="footer-contact-phoneno">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"></path>
                </svg>
              </div>
              {" "}
              <div className="contact-no">
                <ul className="phone-list">
                  <li>
                    <a href="tel:+919977085405">
                      +91 99770-85405 ,
                    </a>
                  </li>
                  <br />
                  {" "}
                  <li>
                    <a href="tel:9977723584">
                      {"+91 9977-723-584 "}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="footer-contact">
            <h3 id="heading-two">
              Get in Touch
            </h3>
            {" "}
            <img src="../../img/new-map.jpeg" alt="Courses Image" style={{ width: "100%", borderRadius: "8px", marginTop: "1rem" }} />
            {" "}
            <div className="footer-contact-phoneno">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"></path>
                </svg>
              </div>
              {" "}
              <div className="contact-no">
                <ul className="phone-list">
                  <li>
                    <a href="tel:9977723584">
                      {"+91 9977-723-584 "}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="footer-contact-mail">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"></path>
                </svg>
              </div>
              {" "}
              <div className="mail-add">
                <ul>
                  <li>
                    <a href="mailto:thecodeofschool@gmail.com">
                      thecodeofschool@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="footer-contact-time">
              <div className="footer-contact-logo">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"></path>
                </svg>
              </div>
              {" "}
              <div className="office">
                <ul>
                  <li>
                    <b>
                      {"Office Time : "}
                    </b>
                    {"Mon–Sat \u00a010:00 AM – 8:00 PM"}
                  </li>
                  {" "}
                  <li>
                    {"Sunday \u00a0\u00a0Closed"}
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            {" "}
            <div className="footer-logo">
              <div className="footer-logo">
            <a aria-label="Instagram" href="https://www.instagram.com/codeofschool/" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.205-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
              </svg>
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/company/code-of-school" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
              </svg>
            </a>
            <a aria-label="Facebook" href="https://www.facebook.com/codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58-.001-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
              </svg>
            </a>
            <a aria-label="X" href="https://x.com/codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z" />
              </svg>
            </a>



            <a aria-label="Pinterest" href="https://www.pinterest.com/Codeofschool7/" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.223.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0" />
              </svg>
            </a>

            <a aria-label="Quora" href="https://www.quora.com/profile/Code-Of-School?q=code%20of%20sch" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M8.73 12.476c-.554-1.098-1.25-2.303-2.513-2.303-.481 0-.821.14-1.13.385l-.598-.752c.56-.567 1.376-1.06 2.529-1.06 1.547 0 2.456.924 3.08 1.877.287-.735.432-1.727.432-2.965 0-2.668-1.31-4.38-3.495-4.38-2.164 0-3.464 1.712-3.464 4.38 0 2.658 1.3 4.365 3.464 4.365.588 0 1.116-.126 1.577-.374l.518.83zM16 8.05c0 4.027-2.926 7.347-6.75 7.951v-1.883c.377-.11.737-.256 1.076-.438l1.293 1.712.976-.68-1.326-1.734c1.38-1.288 2.248-3.168 2.248-5.268 0-4.446-3.582-8.05-8-8.05S0 3.604 0 8.05c0 4.017 2.926 7.347 6.75 7.951V14.12C3.837 13.562 1.65 11.062 1.65 8.05c0-3.508 2.844-6.35 6.35-6.35s6.35 2.842 6.35 6.35c0 1.637-.62 3.13-1.638 4.254l-1.153-1.525c.363-.86.564-1.855.564-2.729 0-3.166-1.824-5.41-4.48-5.41s-4.48 2.244-4.48 5.41 1.824 5.41 4.48 5.41c.712 0 1.36-.15 1.922-.436l.747 1.196-.97.638.88 1.32z" />
              </svg>
            </a>

            <a aria-label="Reddit" href="https://www.reddit.com/user/codeofschool/" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M6.167 8a.83.83 0 0 0-.83.83c0 .459.372.84.83.831a.831.831 0 0 0 0-1.661m1.843 3.647c.315 0 1.403-.038 1.976-.611a.23.23 0 0 0 0-.306.213.213 0 0 0-.306 0c-.353.363-1.126.487-1.67.487-.545 0-1.308-.124-1.671-.487a.213.213 0 0 0-.306 0 .213.213 0 0 0 0 .306c.564.563 1.652.61 1.977.61zm.992-2.807c0 .458.373.83.831.83s.83-.381.83-.83a.831.831 0 0 0-1.66 0z" />
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.828-1.165c-.315 0-.609.128-.832.335a5.76 5.76 0 0 0-2.89-1.08l.49-2.317 1.602.342a.98.98 0 1 0 .112-.492l-1.81-.387a.24.24 0 0 0-.287.194l-.547 2.583a5.8 5.8 0 0 0-3.133 1.077 1.18 1.18 0 0 0-.825-.334 1.18 1.18 0 0 0-.59 2.19c-.02.14-.03.284-.03.43 0 1.96 2.248 3.55 5.022 3.55 2.774 0 5.022-1.59 5.022-3.55 0-.143-.01-.284-.029-.422a1.18 1.18 0 0 0 .597-2.198Z" />
              </svg>
            </a>

            <a aria-label="Medium" href="https://medium.com/@codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M9.025 8c0 2.42-2.02 4.38-4.512 4.38C2.02 12.38 0 10.42 0 8s2.02-4.38 4.513-4.38C7.005 3.62 9.025 5.58 9.025 8m4.95 0c0 2.277-1.01 4.123-2.256 4.123S9.462 10.277 9.462 8s1.01-4.123 2.257-4.123S13.975 5.723 13.975 8M16 8c0 2.04-.355 3.694-.794 3.694-.438 0-.793-1.654-.793-3.694s.355-3.694.793-3.694C15.645 4.306 16 5.96 16 8" />
              </svg>
            </a>

            <a aria-label="Substack" href="https://substack.com/@codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M15 3.604H1v1.891h14v-1.89ZM1 7.208V16l7-3.926L15 16V7.208H1ZM15 0H1v1.89h14V0Z" />
              </svg>
            </a>

            <a aria-label="Stack Overflow" href="https://stackoverflow.com/users/33383858/codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M12.412 14.572V10.29h1.428V16H1v-5.71h1.429v4.281h9.983z" />
                <path d="M3.857 13.145h7.143v-1.429H3.857zm.192-3.285 6.98 1.458.294-1.398-6.98-1.468zm.969-3.368 6.463 3.005.597-1.291-6.463-3.005zm1.89-3.172 5.47 4.557.917-1.095-5.47-4.567zm3.655-3.12-1.14.847 4.283 5.75 1.139-.848z" />
              </svg>
            </a>

          </div>
            </div>
          </div>
        </div>
        {" "}
        {" "}
        <div className="footer-offer">
          <div className="footer-courses">
            {" "}
            <div className="footer-left">
              <h4>
                Courses We Offer Offline
              </h4>
              {" "}
              <div className="footer-coures">
                <Link to="/digital_marketing.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Digital Marketing Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/ui_ux_design.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    UI UX Design Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/data_science.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Data Science Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/video_editing.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Video Editing Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/python_full_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Python Full Stack Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/python.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Python Programming Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/frontend_with_react.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {"Frontend Development With React & Angular Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/wordpress_development.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" WordPress Development Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/django.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Python With Django Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/mern_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    MERN Stack Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/reactnative.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Mobile App Development Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/business_development_executive.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {"Business Development & Sales Training Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/dsa.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {"Data Structures & Algorithms Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/data_science.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Data Science Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/machine_learning.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Machine Learning Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/reactnative.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Frontend Development Course Online |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/php.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" PHP Core & Advanced Course "}
                  </p>
                  {" "}
                </Link>
                {" "}
                <a href="" style={{ textDecoration: "none" }}>
                  {" "}
                  <p></p>
                  {" "}
                </a>
                {" "}
                <a href="" style={{ textDecoration: "none" }}>
                  {" "}
                  <p></p>
                  {" "}
                </a>
              </div>
            </div>
            {" "}
            <hr />
            {" "}
            {" "}
            <div className="footer-right">
              <h4>
                Courses We Offer Online
              </h4>
              {" "}
              <div className="footer-coures">
                <Link to="/digital_marketing.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Digital Marketing Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <a href="./ui_ux_design.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online UI UX Development Course |
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./data_science.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Data Science Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./video_editing.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online Video Editing Course |
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./python_full_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Python Full Stack Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./python.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Python Programming Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./frontend_with_react.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online React & Angular Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./wordpress_development.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online WordPress Development Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./django.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Django Web Development Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./mern_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online MERN Full Stack Course |
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./reactnative.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Mobile App Development Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./business_development_executive.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Business Development & Sales Training Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./dsa.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {"Data Structures & Algorithms Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./data_science.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online Data Science Course |
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./machine_learning.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online ML & Deep Learning Course |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./reactnative.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Frontend Development Course Online |"}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="./php.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online PHP Core & Advanced Course "}
                  </p>
                  {" "}
                </a>
                {" "}
                <a href="" style={{ textDecoration: "none" }}>
                  {" "}
                  <p></p>
                  {" "}
                </a>
                {" "}
                <a href="" style={{ textDecoration: "none" }}>
                  {" "}
                  <p></p>
                  {" "}
                </a>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <div className="coures-location">
          <h4>
            JOIN OUR COURSES ONLINE, DESIGNED FOR YOUR CITY
          </h4>
          {" "}
          <p>
            <Link to="/citys/courses_in_delhi.html">
              Delhi
            </Link>
            {" | "}
            <Link to="/citys/courses_in_bhopal.html">
              Bhopal
            </Link>
            {" | "}
            <Link to="/citys/courses_in_pune.html">
              Pune
            </Link>
            {" | "}
            <Link to="/citys/courses_in_mumbai.html">
              Mumbai
            </Link>
            {" | "}
            <Link to="/citys/courses_in_lucknow.html">
              Lucknow
            </Link>
            {" | "}
            <Link to="/citys/courses_in_ahmedabad.html">
              Ahmedabad
            </Link>
            {" | "}
            <Link to="/citys/courses_in_dewas.html">
              Dewas
            </Link>
            {" | "}
            <Link to="/citys/courses_in_indore.html">
              Indore
            </Link>
            {" | "}
            <Link to="/citys/courses_in_ujjain.html">
              Ujjain
            </Link>
            {" | "}
            <Link to="/citys/courses_in_harda.html">
              Harda
            </Link>
            {" | "}
            <Link to="/citys/courses_in_mhow.html">
              Mhow
            </Link>
            {"| "}
            <Link to="/citys/courses_in_hoshangabad.html">
              Hoshangabad
            </Link>
            {" | "}
            <Link to="/citys/courses_in_seoni_malwa.html">
              Seoni Malwa
            </Link>
            {" | "}
            <Link to="/citys/courses_in_sehore.html">
              Sehore
            </Link>
            {" | "}
            <Link to="/citys/courses_in_sagar.html">
              Sagar
            </Link>
            {" | "}
            <Link to="/citys/courses_in_dhar.html">
              Dhar
            </Link>
            {" |"}
            <br />
            {" "}
            <Link to="/citys/courses_in_jabalpur.html">
              Jabalpur
            </Link>
            {" | "}
            <Link to="/citys/courses_in_satna.html">
              Satna
            </Link>
            {" | "}
            <Link to="/citys/courses_in_gwalior.html">
              Gwalior
            </Link>
            {" | "}
            <Link to="/citys/courses_in_chennai.html">
              Chennai
            </Link>
            {" | "}
            <Link to="/citys/courses_in_udaipur.html">
              Udaipur
            </Link>
            {" | "}
            <Link to="/citys/courses_in_surat.html">
              Surat
            </Link>
            {" | "}
            <Link to="/citys/courses_in_jaipur.html">
              Jaipur
            </Link>
            {" | "}
            <Link to="/citys/courses_in_chandigarh.html">
              Chandigarh
            </Link>
            {" | "}
            <Link to="/citys/courses_in_nagpur.html">
              Nagpur
            </Link>
            {" | "}
            <Link to="/citys/courses_in_noida.html">
              Noida
            </Link>
            {" | "}
            <Link to="/citys/courses_in_kanpur.html">
              Kanpur
            </Link>
            {" | "}
            <Link to="/citys/courses_in_kota.html">
              Kota
            </Link>
            {" |"}
            <br />
            {" "}
            <Link to="/citys/courses_in_varanasi.html">
              Varanasi
            </Link>
            {" | "}
            <Link to="/citys/courses_in_gurgaon.html">
              Gurgaon
            </Link>
            {" | "}
            <Link to="/citys/courses_in_patna.html">
              Patna
            </Link>
            {" | "}
            <Link to="/citys/courses_in_amritsar.html">
              Amritsar
            </Link>
            {" | "}
            <Link to="/citys/courses_in_thane.html">
              Thane
            </Link>
            {" | "}
            <Link to="/citys/courses_in_agra.html">
              Agra
            </Link>
            {" | "}
            <Link to="/citys/courses_in_srinagar.html">
              Srinagar
            </Link>
            {" | "}
            <Link to="/citys/courses_in_navi_mumbai.html">
              Navi Mumbai
            </Link>
            {" | "}
            <Link to="/citys/courses_in_vadodara.html">
              Vadodara
            </Link>
            {" | "}
            <Link to="/citys/courses_in_nashik.html">
              Nashik
            </Link>
          </p>
        </div>
        {" "}
        <hr />
        {" "}
        {" "}
        <div className="footer-parttwo">
          <h3>
            {"Copyright © 2025 "}
            Code of School
            {" All rights reserved"}
          </h3>
        </div>
      </footer>
      {" "}
      {" "}
    </PageFrame>
  );
}
