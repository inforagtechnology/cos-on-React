import { useState } from "react";
import { Link } from "react-router-dom";
import { cities, footerCourses } from "../courses.js";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/course", label: "Courses" },
  { to: "/placement", label: "Our Placements" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact-us", label: "Contact Us" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header>
        <nav>
          <div className="nav-image">
            <Link to="/">
              <img src="/img/g2.png" alt="Code Of School" />
            </Link>
          </div>
          <div className="nav-pg">
            <ul className="nav-page">
              {navigation.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}>{label === "Courses" ? "Courses ▼" : label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav-but has-sitewide-login">
            <a href="tel:+919977723584" className="call-btn">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              Enroll Now
            </a>
            <Link to="/login" className="call-btn sitewide-login-button">
              Login
            </Link>
          </div>
          <button
            aria-label="Open navigation"
            className="hamburger-menu"
            onClick={() => setMobileOpen(true)}
            type="button"
          >
            ☰
          </button>
        </nav>
      </header>
      <div className={`mobile-nav-overlay${mobileOpen ? " active" : ""}`}>
        <button
          aria-label="Close navigation"
          className="close-btn"
          onClick={() => setMobileOpen(false)}
          type="button"
        >
          ×
        </button>
        <ul className="mobile-nav-page">
          {navigation.map(({ to, label }) => (
            <li key={label}>
              <Link onClick={() => setMobileOpen(false)} to={to}>{label}</Link>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-button">
          <Link
            className="call-btn sitewide-login-button"
            onClick={() => setMobileOpen(false)}
            to="/login"
          >
            Login
          </Link>
          <Link className="call-btn" onClick={() => setMobileOpen(false)} to="/contact-us">
            <i className="fa-solid fa-phone" aria-hidden="true" />
            Enroll Now
          </Link>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ className = "" }) {
  return (
    <footer className={className}>
      <div className="footer-partone">
        <div className="footer-inforag">
          <div className="footer-image">
            <Link to="/">
              <img src="/img/g2.png" alt="Code Of School Logo" />
            </Link>
          </div>
          <div className="footer-dis">
            <p>
              Code of School empowers future tech innovators through hands-on training in coding, data science, AI, and full-stack development. Our practical, industry-driven curriculum ensures students gain job-ready skills and real-world project experience.

            </p>
          </div>
          <div className="footer-log">
            <div className="logo-box"><img src="/img/course_img/cmmi-removebg-preview-3.png" alt="CMMI" /></div>
            <div className="logo-box"><img src="/img/course_img/iso-final-removebg-preview-1.png" alt="ISO" /></div>
            <div className="logo-box"><img src="/img/course_img/iso-removebg-preview-1.png" alt="ISO" /></div>
            <div className="logo-box"><img src="/img/course_img/msme-removebg-preview.png" alt="MSME" /></div>
          </div>
        </div>

        <div className="footer-quicklink">
          <ul>
            <h3 id="heading">Quick Links</h3>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/course">Courses</Link></li>
            <li><Link to="/placement">Our Placement</Link></li>
            <li><Link to="/blogs">Blog</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3 id="heading-three">Connect With Us</h3>
          <div className="footer-contact-loc">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
              </svg>
            </div>
            <div className="footer-contact-location">
              <a href="https://maps.google.com/?q=Code+Of+School+Indore" target="_blank" rel="noreferrer">
                <b>Head Office (Indore):</b> Office No. 421, Shagun Tower, Vijay Nagar, Indore, MP
              </a>
            </div>
          </div>
          <div className="footer-contact-phoneno">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
              </svg>
            </div>
            <div className="contact-no">
              <ul className="phone-list">
                <li><a href="tel:+919977723584">+91 9977-723-584</a></li>
                <li><a href="tel:+919165234695">+91 9165-234-695</a></li>
              </ul>
            </div>
          </div>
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



        <div className="footer-contact">
          <h3 id="heading-two">Get in Touch</h3>
             <img src="/img/new-map.jpeg" alt="Map Image" style={{ width: "100%", borderRadius: "8px", marginTop: "1rem" }} />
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
          <div className="footer-contact-mail">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.217l-8 4.8-8-4.8zm0 1.383V12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5.383l-7.486 4.492a1 1 0 0 1-1.028 0z" />
              </svg>
            </div>
            <div className="mail-add">
              <ul>
                <li><a href="mailto:thecodeofschool@gmail.com">thecodeofschool@gmail.com</a></li>
              </ul>
            </div>
          </div>
          {/* <div className="footer-contact-time">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.5-12a.5.5 0 0 0-1 0v4.25c0 .166.083.321.222.416l3 2a.5.5 0 0 0 .555-.832L8.5 8.016z" />
              </svg>
            </div>
            <div className="contact-time">
              <ul>
                <li>Mon–Sat 10:00 AM – 8:00 PM</li>
                <li>Sunday Closed</li>
              </ul>
            </div>
          </div> */}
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

      <div className="footer-offer">
        <div className="footer-coures">
          <h4>Courses We Offer Offline</h4>
          <div className="footer-coures-left">
            {footerCourses.map((course, index) => (
              <Link key={course.name} to={course.to}>
                {course.name}{index < footerCourses.length - 1 ? " |" : ""}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="coures-location">
        <h4>JOIN OUR COURSES ONLINE, DESIGNED FOR YOUR CITY</h4>
        <p>
          {cities.map((city, index) => (
            <span key={city.name}>
              <Link to={city.to}>{city.name}</Link>
              {index < cities.length - 1 ? " | " : ""}
            </span>
          ))}
        </p>
      </div>

      {/* <div className="footer-parttwo">
        <h3>
          Copyright © 2025 Code of School
          {" "}All rights reserved
        </h3>
      </div> */}
    </footer>
  );
}
