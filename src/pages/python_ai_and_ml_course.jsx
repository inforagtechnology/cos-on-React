import PageFrame from "@/runtime/PageFrame.jsx";
import { Link } from "react-router-dom";

// Converted from python_ai_and_ml_course.html
const styles = [{ href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" }, { href: "/header-footer.css" }, { href: "/course.css" }];
const scripts = [{ src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" }, { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" }, { src: "/script.js", names: {"fn":["showCourseList"],"vars":[],"lex":["faqs","cards","observer"],"consts":["faqs","cards","observer"]} }];

export default function Page() {
  return (
    <PageFrame
      styles={styles}
      scripts={scripts}
      head={
        <>
          <title>Python AI and Machine Learning Course | Code of School</title>
          <link rel="icon" href="./img/cos-white-logo2.png" type="image/webp" />
          <meta name="description" content="Learn Python from basics to advanced. Automation, OOP, web scraping, Flask, and real-world projects." />
          <link rel="canonical" href="https://codeofschool.com/courses/python" />
          <meta name="keywords" content="Python programming course Indore, Python training Indore, Learn Python Indore, Code of School" />
          <meta name="author" content="Ritendra Gour" />
          <meta name="robots" content="index, follow" />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Python AI and Machine Learning Course | Code Of School" />
          <meta property="og:description" content="Learn Python from basics to advanced. Automation, OOP, web scraping, Flask, and real-world projects." />
          <meta property="og:url" content="https://codeofschool.com/python.html" />
          <meta property="og:site_name" content="Code of School" />
          <meta property="og:image" content="https://codeofschool.com/img/cos-white-logo2.png" />
          <meta itemProp="name" content="Code Of School" />
          <meta itemProp="description" content="Start your career in PHP development. Learn PHP, OOP, MySQL, Laravel, and REST APIs while building secure web applications. Get certified at Code of School, Indore." />
          <meta itemProp="image" content="./img/cos-white-logo2.png" />
          <meta itemProp="name" content="Code Of School" />
          <meta itemProp="description" content={"Become a mobile app developer by building Android and iOS apps using React Native and Flutter. Gain hands-on experience with live projects, Play Store deployment, and job assistance.\n        and build real-world projects to become job-ready"} />
          <meta itemProp="image" content="./img/cos-white-logo2.png" />
          <meta name="twitter:card" content="https://codeofschool.com/img/cos-white-logo2.png" />
          <meta name="twitter:site" content="@codeofschool" />
          <meta name="twitter:title" content="Python AI and Machine Learning Course | Code Of School" />
          <meta name="twitter:description" content="Learn Python from basics to advanced. Automation, OOP, web scraping, Flask, and real-world projects." />
          <meta name="twitter:image" content="https://codeofschool.com/img/cos-white-logo2.png" />
        </>
      }
    >
      <div className="main">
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
              ☰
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
        <a href="https://wa.me/919977723584?text=Hi%20I%20need%20help" className="whatsapp-float" id="whatsappButton" target="_blank">
          {" "}
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp Chat" />
          {" "}
          <span className="notification-dot"></span>
          {" "}
        </a>
        {" "}
        {" "}
        <section className="course-sec-one">
          <div className="hero">
            <div className="hero-grid">
              {" "}
              <div>
                <div className="hero-breadcrumb">
                  <Link to="/">
                    Home
                  </Link>
                  <span>
                    ›
                  </span>
                  {" "}
                  <Link to="/course.html">
                    Development
                  </Link>
                  <span>
                    ›
                  </span>
                  {" "}
                  <span style={{ color: "rgba(255,255,255,.8)" }}>
                    {"Python AI & Machine Learning"}
                  </span>
                </div>
                {" "}
                <div className="course-badges">
                  <span className="badge badge-gold">
                    ⭐ Most Popular
                  </span>
                  {" "}
                  <span className="badge badge-green">
                    ✓ Updated 2026
                  </span>
                  {" "}
                  <span className="badge badge-blue">
                    🎓 Certificate Included
                  </span>
                </div>
                {" "}
                <h1>
                  {"Master Python, AI & Machine Learning "}
                  <br />
                  <em>
                    Build Intelligent Applications for the Future
                  </em>
                </h1>
                {" "}
                <p className="hero-desc">
                  {"Complete Python AI & Machine Learning course covering Python programming, data analysis, machine learning, deep learning, Generative AI, LLMs, OpenAI APIs, and real-world AI projects. Learn from industry experts and become job-ready with hands-on training."}
                </p>
                {" "}
                <div className="hero-meta">
                  <div className="meta-item">
                    <span className="meta-icon">
                      ⭐
                    </span>
                    <strong>
                      4.9
                    </strong>
                    {"\u00a0rating "}
                  </div>
                  {" "}
                  <div className="meta-item">
                    <span className="meta-icon">
                      👥
                    </span>
                    <strong>
                      31,500+
                    </strong>
                    {"\u00a0students"}
                  </div>
                  {" "}
                  <div className="meta-item">
                    <span className="meta-icon">
                      🕐
                    </span>
                    <strong>
                      58 hours
                    </strong>
                    {"\u00a0of video"}
                  </div>
                  {" "}
                  <div className="meta-item">
                    <span className="meta-icon">
                      🌐
                    </span>
                    English · Hindi subtitles
                  </div>
                  {" "}
                  <div className="meta-item">
                    <span className="meta-icon">
                      📱
                    </span>
                    {"Mobile & Desktop"}
                  </div>
                </div>
                {" "}
                {" "}
                <div className="hero-action-btns">
                  {" "}
                  <a href="./CoursePdf/Python AI and ML Course Code Of  School.pdf" className="hero-btn-download" download="">
                    {" "}
                    <span className="btn-icon">
                      ⬇
                    </span>
                    {" Download Brochure "}
                  </a>
                  {" "}
                  {" "}
                  <a href="./CoursePdf/Python AI and ML Course Code Of  School.pdf" className="hero-btn-syllabus" target="_blank">
                    {" "}
                    <span className="btn-icon">
                      📄
                    </span>
                    {" See Syllabus "}
                  </a>
                </div>
                {" "}
                <div className="hero-stats-row">
                  <div className="hero-stat">
                    <strong>
                      58h
                    </strong>
                    <span>
                      Video Content
                    </span>
                  </div>
                  {" "}
                  <div className="hero-stat">
                    <strong>
                      12
                    </strong>
                    <span>
                      Real Projects
                    </span>
                  </div>
                  {" "}
                  <div className="hero-stat">
                    <strong>
                      160+
                    </strong>
                    <span>
                      Lectures
                    </span>
                  </div>
                  {" "}
                  <div className="hero-stat">
                    <strong>
                      Lifetime
                    </strong>
                    <span>
                      Access
                    </span>
                  </div>
                </div>
              </div>
              {" "}
              {" "}
              <div>
                <div className="enroll-card">
                  <img style={{ height: "350px" }} src="./img/CodeOfSchoolCertificate.png" alt="Course Certificate" className="course-preview-img" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section>
          <div className="slider">
            <div className="slide-track">
              <div className="slide-item">
                Digital Marketing Course
              </div>
              {" "}
              <div className="slide-item">
                Web Development
              </div>
              {" "}
              <div className="slide-item">
                MERN Stack
              </div>
              {" "}
              <div className="slide-item">
                React JS
              </div>
              {" "}
              <div className="slide-item">
                Python
              </div>
              {" "}
              <div className="slide-item">
                Data Science
              </div>
              {" "}
              <div className="slide-item">
                Digital Marketing Course
              </div>
              {" "}
              <div className="slide-item">
                Web Development
              </div>
              {" "}
              <div className="slide-item">
                MERN Stack
              </div>
              {" "}
              <div className="slide-item">
                React JS
              </div>
              {" "}
              <div className="slide-item">
                Python
              </div>
              {" "}
              <div className="slide-item">
                Data Science
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="stats-container">
            <div className="stat-box">
              <h2>
                100+ Hrs
              </h2>
              {" "}
              <p>
                Hands on Learning
              </p>
            </div>
            {" "}
            <div className="stat-box">
              <h2>
                Live Projects
              </h2>
              {" "}
              <p>
                Hands-on practical learning
              </p>
            </div>
            {" "}
            <div className="stat-box">
              <h2>
                50+ Hrs
              </h2>
              {" "}
              <p>
                Practical Assignments
              </p>
            </div>
            {" "}
            <div className="stat-box">
              <h2>
                Lifetime
              </h2>
              {" "}
              <p>
                Community Support
              </p>
            </div>
            {" "}
            <div className="stat-box">
              <h2>
                8+
              </h2>
              {" "}
              <p>
                Experienced Faculties
              </p>
            </div>
            {" "}
            <div className="stat-box">
              <h2>
                300+
              </h2>
              {" "}
              <p>
                Learners Trained Each Year
              </p>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="cert-section">
          <h2 className="cert-title">
            Get a
            <span>
              {" Certificate "}
            </span>
            {"from a "}
            <span>
              Certified Institute
            </span>
          </h2>
          {" "}
          <div className="cert-slider">
            <div className="cert-track">
              <div className="cert-card">
                <img src="./img/stu/img(1).png" alt="certificate" />
              </div>
              {" "}
              <div className="cert-card">
                <img src="./img/stu/img(2).png" alt="certificate" />
              </div>
              {" "}
              <div className="cert-card">
                <img src="./img/stu/img(3).png" alt="certificate" />
              </div>
              {" "}
              <div className="cert-card">
                <img src="./img/stu/img(4).png" alt="certificate" />
              </div>
              {" "}
              <div className="cert-card">
                <img src="./img/stu/img(5).png" alt="certificate" />
              </div>
              {" "}
              <div className="cert-card">
                <img src="./img/stu/img(2).png" alt="certificate" />
              </div>
            </div>
          </div>
        </section>
        {" "}
        <section className="text-section">
          <h3>
            {"We provide industry-level, "}
            <span>
              ISO-certified
            </span>
            {" credentials designed to strengthen your professional profile and resume. Throughout our program, you will earn multiple certifications — including completion diplomas, task-based, and excellence awards — that validate your "}
            <span>
              skills and dedication
            </span>
            {" to future employers."}
          </h3>
        </section>
        {" "}
        {" "}
        <section className="gallery">
          <div className="left">
            <div className="sec-two-left-partthree">
              <h1 className="sec-two-left-partthree-headone">
                {"What you'll Learn in Our "}
                <span>
                  {"Python AI & Machine Learning"}
                </span>
                {" course"}
              </h1>
              {" "}
              <div className="sec-two-left-partfour">
                <h2 className="sec-two-left-partthree-headtwo">
                  Python Programming Fundamentals
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  Object-Oriented Programming (OOP)
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  {"Data Analysis with NumPy & Pandas"}
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  Machine Learning with Scikit-learn
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  {"Deep Learning using TensorFlow & Keras"}
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  {"Generative AI & Large Language Models"}
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  {"OpenAI API, Gemini API & LangChain"}
                </h2>
                {" "}
                <h2 className="sec-two-left-partthree-headtwo">
                  {"AI Project Development & Deployment"}
                </h2>
              </div>
            </div>
            {" "}
            <div className="sec-two-left-partone">
              <div className="sec-two-left-partone-one">
                <h3 className="sec-two-left-partone-headone">
                  0 - 2 Week
                </h3>
                {" "}
                <h3 className="sec-two-left-partone-headtwo">
                  0 - 26 Lessons
                </h3>
              </div>
              {" "}
              <h1 className="sec-two-left-partone-headthree">
                {"Python Programming Fundamentals "}
              </h1>
              {" "}
              <h2 className="sec-two-left-partone-headfour">
                Master Python fundamentals and OOP concepts.
              </h2>
              {" "}
              <div className="sec-two-left-parttwo">
                <ul>
                  <li className="sec-two-left-parttwo-li">
                    {"Variables, Loops & Functions"}
                  </li>
                  {" "}
                  <li className="sec-two-left-parttwo-li">
                    {"OOP & Modules"}
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="sec-two-left-partone">
              <div className="sec-two-left-partone-one">
                <h3 className="sec-two-left-partone-headone">
                  3 - 4 Week
                </h3>
                {" "}
                <h3 className="sec-two-left-partone-headtwo">
                  26 - 56 Lessons
                </h3>
              </div>
              {" "}
              <h1 className="sec-two-left-partone-headthree">
                Intermediate Python
              </h1>
              {" "}
              <h2 className="sec-two-left-partone-headfour">
                File handling, APIs, web scraping, and automation.
              </h2>
              {" "}
              <div className="sec-two-left-parttwo">
                <ul>
                  <li className="sec-two-left-parttwo-li">
                    {"File I/O & Web Scraping"}
                  </li>
                  {" "}
                  <li className="sec-two-left-parttwo-li">
                    {"API Integration & Automation"}
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="sec-two-left-partone">
              <div className="sec-two-left-partone-one">
                <h3 className="sec-two-left-partone-headone">
                  4 - 7 Week
                </h3>
                {" "}
                <h3 className="sec-two-left-partone-headtwo">
                  56 - 70 Lessons
                </h3>
              </div>
              {" "}
              <h1 className="sec-two-left-partone-headthree">
                {"Data Analysis & Machine Learning "}
              </h1>
              {" "}
              <h2 className="sec-two-left-partone-headfour">
                {"Work with real datasets and build machine learning models. "}
              </h2>
              {" "}
              <div className="sec-two-left-parttwo">
                <ul>
                  <li className="sec-two-left-parttwo-li">
                    {"NumPy, Pandas & Data Visualization"}
                  </li>
                  {" "}
                  <li className="sec-two-left-parttwo-li">
                    Machine Learning with Scikit-learn
                  </li>
                </ul>
              </div>
            </div>
            {" "}
            <div className="sec-two-left-partone">
              <div className="sec-two-left-partone-one">
                <h3 className="sec-two-left-partone-headone">
                  7 - 10 Week
                </h3>
                {" "}
                <h3 className="sec-two-left-partone-headtwo">
                  70- 90 Lessons
                </h3>
              </div>
              {" "}
              <h1 className="sec-two-left-partone-headthree">
                {"Generative AI & Real-World Projects "}
              </h1>
              {" "}
              <h2 className="sec-two-left-partone-headfour">
                {"Create AI applications using modern tools and deploy your projects. "}
              </h2>
              {" "}
              <div className="sec-two-left-parttwo">
                <ul>
                  <li className="sec-two-left-parttwo-li">
                    {"OpenAI API, Gemini API & LangChain"}
                  </li>
                  {" "}
                  <li className="sec-two-left-parttwo-li">
                    {"AI Project Development & Deployment"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {" "}
          {" "}
          <div className="right">
            <div className="sec-two-right-partone">
              <h1 className="sec-two-right-partone-head">
                Course Duration
              </h1>
              {" "}
              <div className="sec-two-right-card">
                <h1 className="right-card-head">
                  Duration
                </h1>
                {" "}
                <h2 className="right-card-headtwo">
                  10 Weeks
                </h2>
              </div>
              {" "}
              <div className="sec-two-right-card">
                <h1 className="right-card-head">
                  Lessons
                </h1>
                {" "}
                <h2 className="right-card-headtwo">
                  90 Lessons
                </h2>
              </div>
              {" "}
              <div className="sec-two-right-card">
                <h1 className="right-card-head">
                  Language
                </h1>
                {" "}
                <h2 className="right-card-headtwo">
                  English + Hindi
                </h2>
              </div>
              {" "}
              <div className="sec-two-right-card">
                <h1 className="right-card-head">
                  Certificate
                </h1>
                {" "}
                <h2 className="right-card-headtwo">
                  Yes
                </h2>
              </div>
              {" "}
              <div className="sec-two-right-card">
                <h1 className="right-card-head">
                  Live Classes
                </h1>
                {" "}
                <h2 className="right-card-headtwo">
                  Yes
                </h2>
              </div>
              {" "}
              <div className="sec-two-right-button">
                <a href={"https://wa.me/919977723584?text=Hi!%20I'm%20interested%20in%20your%20Python%20Development%20course.%20Please%20share%20more%20details."} target="_blank">
                  {" "}
                  <button>
                    Enroll Now
                  </button>
                  {" "}
                </a>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section className="faq-section">
          <h2>
            {"Frequently Asked "}
            <span>
              Questions
            </span>
          </h2>
          {" "}
          <div className="faq">
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  {"What will I learn in this Python AI & Machine Learning course?"}
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  You will learn Python programming, data analysis, machine learning, deep learning, Generative AI, APIs, LangChain, and real-world AI project development.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  Is this course suitable for beginners?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  Yes. The course starts with Python basics and gradually covers advanced AI and Machine Learning concepts, making it perfect for beginners.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  Which tools and technologies are covered?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  You will work with Python, NumPy, Pandas, Scikit-learn, TensorFlow, Keras, OpenAI API, Gemini API, LangChain, Flask, Django, Git, and GitHub.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  Will I build real-world AI projects?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  Yes. You will build multiple hands-on projects including AI chatbots, machine learning models, data analysis dashboards, and a final AI capstone project.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  Will I receive a certificate after completing the course?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  Yes. You will receive an industry-recognized certificate after successfully completing the course and projects.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  What career opportunities are available after this course?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  You can apply for roles such as Python Developer, AI Engineer, Machine Learning Engineer, Data Scientist, Data Analyst, and AI Application Developer.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  Do you provide placement assistance?
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  Yes. We provide resume building, GitHub portfolio guidance, mock interviews, career mentoring, and placement assistance.
                </p>
              </div>
            </div>
            {" "}
            <div className="faq-item">
              <div className="faq-question">
                <p>
                  {"How long is the Python AI & Machine Learning course?"}
                </p>
                <span className="icon">
                  +
                </span>
              </div>
              {" "}
              <div className="faq-answer">
                <p>
                  The course duration is approximately 6–8 months and includes live classes, practical assignments, real-world projects, and interview preparation.
                </p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {" "}
        <section>
          <div className="section-sec">
            <div className="section-card" id="reviews">
              <h2>
                Student Reviews
              </h2>
              {" "}
              <div className="rating-summary">
                <div className="rating-big">
                  <div className="rating-num">
                    4.9
                  </div>
                  {" "}
                  <div className="stars-row">
                    ★★★★★
                  </div>
                  {" "}
                  <div className="rating-count">
                    Course Rating
                  </div>
                </div>
                {" "}
                <div className="rating-bars">
                  <div className="rating-bar-row">
                    <span className="bar-stars">
                      5 ★
                    </span>
                    {" "}
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: "88%" }}></div>
                    </div>
                    <span className="bar-pct">
                      88%
                    </span>
                  </div>
                  {" "}
                  <div className="rating-bar-row">
                    <span className="bar-stars">
                      4 ★
                    </span>
                    {" "}
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: "9%" }}></div>
                    </div>
                    <span className="bar-pct">
                      9%
                    </span>
                  </div>
                  {" "}
                  <div className="rating-bar-row">
                    <span className="bar-stars">
                      3 ★
                    </span>
                    {" "}
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: "2%" }}></div>
                    </div>
                    <span className="bar-pct">
                      2%
                    </span>
                  </div>
                  {" "}
                  <div className="rating-bar-row">
                    <span className="bar-stars">
                      2 ★
                    </span>
                    {" "}
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: "1%" }}></div>
                    </div>
                    <span className="bar-pct">
                      1%
                    </span>
                  </div>
                  {" "}
                  <div className="rating-bar-row">
                    <span className="bar-stars">
                      1 ★
                    </span>
                    {" "}
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: "0%" }}></div>
                    </div>
                    <span className="bar-pct">
                      0%
                    </span>
                  </div>
                </div>
              </div>
              {" "}
              <div className="reviews-grid">
                <div className="review-card">
                  <div className="review-top">
                    <div className="review-avatar" style={{ background: "#ede9fe", color: "#7c3aed" }}>
                      SH
                    </div>
                    {" "}
                    <div>
                      <div className="review-name">
                        Samir Hussain
                      </div>
                      {" "}
                      <div className="review-stars">
                        ★★★★★
                      </div>
                      {" "}
                      <div className="review-date">
                        November 2024
                      </div>
                    </div>
                  </div>
                  {" "}
                  <p className="review-text">
                    The automation and web scraping modules saved me 4 hours per day at work. Built a custom price tracker for Amazon products. Python is life-changing.
                  </p>
                  {" "}
                  <div className="helpful">
                    {"👍 "}
                    <span>
                      148 people
                    </span>
                    {" found this helpful"}
                  </div>
                </div>
                {" "}
                <div className="review-card">
                  <div className="review-top">
                    <div className="review-avatar" style={{ background: "#dcfce7", color: "#059669" }}>
                      TR
                    </div>
                    {" "}
                    <div>
                      <div className="review-name">
                        Tara Rajput
                      </div>
                      {" "}
                      <div className="review-stars">
                        ★★★★★
                      </div>
                      {" "}
                      <div className="review-date">
                        October 2024
                      </div>
                    </div>
                  </div>
                  {" "}
                  <p className="review-text">
                    Best Python course for non-programmers. I am an accountant and learned Python to automate my Excel reports. Promoted to data analyst in 3 months.
                  </p>
                  {" "}
                  <div className="helpful">
                    {"👍 "}
                    <span>
                      102 people
                    </span>
                    {" found this helpful"}
                  </div>
                </div>
                {" "}
                <div className="review-card">
                  <div className="review-top">
                    <div className="review-avatar" style={{ background: "#fef3c7", color: "#d97706" }}>
                      MV
                    </div>
                    {" "}
                    <div>
                      <div className="review-name">
                        Manish Vyas
                      </div>
                      {" "}
                      <div className="review-stars">
                        ★★★★★
                      </div>
                      {" "}
                      <div className="review-date">
                        October 2024
                      </div>
                    </div>
                  </div>
                  {" "}
                  <p className="review-text">
                    Flask web framework section was very practical. Built a complete CRUD web app and deployed it. Got a backend Python developer role at ₹5.5 LPA.
                  </p>
                  {" "}
                  <div className="helpful">
                    {"👍 "}
                    <span>
                      79 people
                    </span>
                    {" found this helpful"}
                  </div>
                </div>
                {" "}
                <div className="review-card">
                  <div className="review-top">
                    <div className="review-avatar" style={{ background: "#dbeafe", color: "#2563eb" }}>
                      KM
                    </div>
                    {" "}
                    <div>
                      <div className="review-name">
                        Kriti Maurya
                      </div>
                      {" "}
                      <div className="review-stars">
                        ★★★★★
                      </div>
                      {" "}
                      <div className="review-date">
                        September 2024
                      </div>
                    </div>
                  </div>
                  {" "}
                  <p className="review-text">
                    {"OOP concepts were explained better than any book I have read. The step-by-step project approach builds real confidence. Highly recommend for beginners. "}
                  </p>
                  {" "}
                  <div className="helpful">
                    {"👍 "}
                    <span>
                      62 people
                    </span>
                    {" found this helpful"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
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
                <img src="./img/course_img/cmmi-removebg-preview-3.png" alt="CMMI" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="./img/course_img/iso-final-removebg-preview-1.png" alt="ISO" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="./img/course_img/iso-removebg-preview-1.png" alt="ISO" />
              </div>
              {" "}
              <div className="logo-box">
                <img src="./img/course_img/msme-removebg-preview.png" alt="MSME" />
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
            <img src="./img/new-map.jpeg" alt="Courses Image" style={{ width: "100%", borderRadius: "8px", marginTop: "1rem" }} />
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
                <Link to="/ui_ux_design.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online UI UX Development Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/data_science.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Data Science Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/video_editing.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online Video Editing Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/python_full_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Python Full Stack Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/python.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Python Programming Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/frontend_with_react.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online React & Angular Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/wordpress_development.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online WordPress Development Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/django.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Django Web Development Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/mern_stack.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    Online MERN Full Stack Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/reactnative.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online Mobile App Development Course |"}
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/business_development_executive.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Business Development & Sales Training Course |"}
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
                    Online Data Science Course |
                  </p>
                  {" "}
                </Link>
                {" "}
                <Link to="/machine_learning.html" style={{ textDecoration: "none" }}>
                  {" "}
                  <p>
                    {" Online ML & Deep Learning Course |"}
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
                    {" Online PHP Core & Advanced Course "}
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
            {" | "}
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
    </PageFrame>
  );
}
