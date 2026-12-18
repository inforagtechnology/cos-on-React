import { Link } from "react-router-dom";
import { footerCourses, cities } from "@/courses.js";

const MAIN_PHONE = "9977723584";

const OFFICES = [
  {
    label: "Head Office (Indore):",
    address:
      "Office No. 421 Fourth Floor, Shagun Tower, Rasoma Square, Vijay Nagar, Ratna Lok Colony, Indore, MP 452010",
    map: "https://www.google.com/maps/place/Code+Of+School/@22.7247256,75.8354956,13z/data=!4m10!1m2!2m1!1scode+of+school+indore!3m6!1s0x3962fd45228527cb:0x7622cac56fecc69d!8m2!3d22.7495525!4d75.8956164!15sChVjb2RlIG9mIHNjaG9vbCBpbmRvcmWSARtzb2Z0d2FyZV90cmFpbmluZ19pbnN0aXR1dGXgAQA!16s%2Fg%2F11xp6pw1j6?entry=ttu&g_ep=EgoyMDI2MDQxMy4wIKXMDSoASAFQAw%3D%3D",
    phones: ["9977723584", "9165234695"],
  },
  {
    label: "Second Branch (Seoni Malwa):",
    address: "Main Road, above SBI Main Branch, near Geeta Talkies, Seoni Malwa. MP 461223",
    map: "https://www.google.com/maps/place/SBI+Branch+Seoni+Malwa/@22.456887,77.4745115,17z/data=!3m1!4b1!4m6!3m5!1s0x397d951da2d23db9:0xb53e632f76801d6f!8m2!3d22.456887!4d77.4745115!16s%2Fg%2F11pv83p_36?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D",
    phones: ["6263945418", "9977723584"],
  },
  {
    label: "Third Branch (Indore):",
    address: "Office No.104, Day Tower, Above Canara bank, Behind Shekhar central, Palasia Square Indore",
    map: "https://www.google.com/maps/place/CANARA+BANK+-+INDORE+PALASIA+POINT/@22.7229014,75.8875932,20.5z/data=!4m7!3m6!1s0x3962fd4ea8f55ef5:0xc0faeb545450efb5!4b1!8m2!3d22.7230581!4d75.8878384!16s%2Fg%2F1q62fh6ws?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D",
    phones: ["9977085405", "9977723584"],
  },
];

const SOCIALS = [
  {
    title: "Instagram",
    href: "https://www.instagram.com/codeofschool/",
    path: "M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334",
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/company/code-of-school",
    path: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
  },
  {
    title: "Facebook",
    href: "https://www.facebook.com/codeofschool",
    path: "M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951",
  },
  {
    title: "X / Twitter",
    href: "https://x.com/codeofschool",
    path: "M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z",
  },
    {
    title: "Pinterest",
    href: "https://x.com/codeofschool",
    path: "M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0",
  },
    {
    title: "Quora",
    href: "https://x.com/codeofschool",
    path: "M8.73 12.476c-.554-1.091-1.204-2.193-2.473-2.193-.242 0-.484.04-.707.142l-.43-.863c.525-.45 1.373-.808 2.464-.808 1.697 0 2.568.818 3.26 1.86.41-.89.605-2.093.605-3.584 0-3.724-1.165-5.636-3.885-5.636-2.68 0-3.839 1.912-3.839 5.636 0 3.704 1.159 5.596 3.84 5.596.425 0 .811-.046 1.166-.15Zm.665 1.3a7.1 7.1 0 0 1-1.83.244C3.994 14.02.5 11.172.5 7.03.5 2.849 3.995 0 7.564 0c3.63 0 7.09 2.828 7.09 7.03 0 2.337-1.09 4.236-2.675 5.464.512.767 1.04 1.277 1.773 1.277.802 0 1.125-.62 1.179-1.105h1.043c.061.647-.262 3.334-3.178 3.334-1.767 0-2.7-1.024-3.4-2.224",
  },
    {
    title: "Reddit",
    href: "https://x.com/codeofschool",
    path: "M6.167 8a.83.83 0 0 0-.83.83c0 .459.372.84.83.831a.831.831 0 0 0 0-1.661m1.843 3.647c.315 0 1.403-.038 1.976-.611a.23.23 0 0 0 0-.306.213.213 0 0 0-.306 0c-.353.363-1.126.487-1.67.487-.545 0-1.308-.124-1.671-.487a.213.213 0 0 0-.306 0 .213.213 0 0 0 0 .306c.564.563 1.652.61 1.977.61zm.992-2.807c0 .458.373.83.831.83s.83-.381.83-.83a.831.831 0 0 0-1.66 0z M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.828-1.165c-.315 0-.602.124-.812.325-.801-.573-1.9-.945-3.121-.993l.534-2.501 1.738.372a.83.83 0 1 0 .83-.869.83.83 0 0 0-.744.468l-1.938-.41a.2.2 0 0 0-.153.028.2.2 0 0 0-.086.134l-.592 2.788c-1.24.038-2.358.41-3.17.992-.21-.2-.496-.324-.81-.324a1.163 1.163 0 0 0-.478 2.224q-.03.17-.029.353c0 1.795 2.091 3.256 4.669 3.256s4.668-1.451 4.668-3.256c0-.114-.01-.238-.029-.353.401-.181.688-.592.688-1.069 0-.65-.525-1.165-1.165-1.165",
  },
   
    {
    title: "Substack",
    href: "https://x.com/codeofschool",
    path: "M15 3.604H1v1.891h14v-1.89ZM1 7.208V16l7-3.926L15 16V7.208zM15 0H1v1.89h14z",
  },
    {
    title: "Medium",
    href: "https://x.com/codeofschool",
    path: "M9.025 8c0 2.485-2.02 4.5-4.513 4.5A4.506 4.506 0 0 1 0 8c0-2.486 2.02-4.5 4.512-4.5A4.506 4.506 0 0 1 9.025 8m4.95 0c0 2.34-1.01 4.236-2.256 4.236S9.463 10.339 9.463 8c0-2.34 1.01-4.236 2.256-4.236S13.975 5.661 13.975 8M16 8c0 2.096-.355 3.795-.794 3.795-.438 0-.793-1.7-.793-3.795 0-2.096.355-3.795.794-3.795.438 0 .793 1.699.793 3.795",
  },
    {
    title: "Stack Overflow",
    href: "https://x.com/codeofschool",
    path: "M12.412 14.572V10.29h1.428V16H1v-5.71h1.428v4.282z M3.857 13.145h7.137v-1.428H3.857zM10.254 0 9.108.852l4.26 5.727 1.146-.852zm-3.54 3.377 5.484 4.567.913-1.097L7.627 2.28l-.914 1.097zM4.922 6.55l6.47 3.013.603-1.294-6.47-3.013zm-.925 3.344 6.985 1.469.294-1.398-6.985-1.468z",
  },
  
];

const CERT_LOGOS = [
  { src: "/img/course_img/cmmi-removebg-preview-3.png", alt: "CMMI" },
  { src: "/img/course_img/iso-final-removebg-preview-1.png", alt: "ISO" },
  { src: "/img/course_img/iso-removebg-preview-1.png", alt: "ISO" },
  { src: "/img/course_img/msme-removebg-preview.png", alt: "MSME" },
];

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us.html" },
  { label: "Courses", to: "/course.html" },
  { label: "Our Placement", to: "/placement.html" },
  { label: "Contact Us", to: "/contact-us.html" },
];

const LEGAL_LINKS = [
  { label: "FAQ", to: "/Frequently-asked-questions.html" },
  { label: "Privacy Policy", to: "/privacy-policy.html" },
  { label: "Terms & Conditions", to: "/termsandcondition.html" },
];

/* ---------- small building blocks ---------- */

const PinIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
  </svg>
);
const MailIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z" />
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
  </svg>
);

function IconBox({ children }) {
  return (
    <span className="tw-flex tw-h-[30px] tw-w-[30px] tw-shrink-0 tw-items-center tw-justify-center tw-rounded-lg tw-border tw-border-white/[0.07] tw-bg-[#0e0e14] tw-text-[#ff933a] tw-transition-colors group-hover:tw-border-[#ff6b1a]/35 group-hover:tw-bg-[#ff6b1a]/20">
      {children}
    </span>
  );
}

function ContactRow({ icon, children }) {
  return (
    <div className="tw-group tw-flex tw-items-start tw-gap-3 tw-border-b tw-border-white/[0.04] tw-py-2.5 last:tw-border-b-0">
      <IconBox>{icon}</IconBox>
      <div className="tw-min-w-0">{children}</div>
    </div>
  );
}

function ColumnHeading({ children }) {
  return (
    <h2 className="tw-relative tw-mb-5 tw-border-b tw-border-white/[0.07] tw-pb-2.5 tw-text-[15px] tw-font-bold tw-uppercase tw-tracking-[2px] tw-text-white after:tw-absolute after:-tw-bottom-px after:tw-left-0 after:tw-h-0.5 after:tw-w-8 after:tw-rounded-sm after:tw-bg-[#ff933a]">
      {children}
    </h2>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="tw-group/link tw-inline-flex tw-max-w-full tw-items-center tw-gap-1.5 tw-overflow-hidden tw-text-ellipsis tw-whitespace-nowrap tw-py-1 tw-text-[15px] tw-text-white tw-no-underline tw-transition-all hover:tw-gap-2.5 hover:tw-text-[#f39b05]"
    >
      <span className="-tw-translate-x-1.5 tw-text-sm tw-font-bold tw-text-[#ff933a] tw-opacity-0 tw-transition-all group-hover/link:tw-translate-x-0 group-hover/link:tw-opacity-100">›</span>
      {children}
    </Link>
  );
}

const textMuted = "tw-text-white/95";

/* ---------- Footer ---------- */

export default function Footer() {
  return (
    <>
      <footer className="tw-relative tw-overflow-hidden tw-bg-[#050508] tw-font-sans">
        {/* glowing top line */}
        <div aria-hidden="true" className="tw-absolute tw-inset-x-0 tw-top-0 tw-h-0.5 tw-bg-gradient-to-r tw-from-transparent tw-via-[#ff933a] tw-to-transparent tw-[background-image:linear-gradient(90deg,transparent_0%,#6e49b8_25%,#ff933a_50%,#6e49b8_75%,transparent_100%)]" />
        {/* ambient glows */}
        <div aria-hidden="true" className="tw-pointer-events-none tw-absolute -tw-left-[120px] -tw-top-[120px] tw-h-[400px] tw-w-[400px] tw-rounded-full tw-bg-[radial-gradient(circle,rgba(110,73,184,0.15)_0%,transparent_70%)]" />
        <div aria-hidden="true" className="tw-pointer-events-none tw-absolute -tw-right-20 tw-bottom-0 tw-h-[300px] tw-w-[300px] tw-rounded-full tw-bg-[radial-gradient(circle,rgba(255,107,26,0.18)_0%,transparent_70%)]" />

        {/* Main grid */}
        <div className="tw-relative tw-z-[1] tw-mx-auto tw-grid tw-max-w-[1320px] tw-grid-cols-1 tw-gap-8 tw-px-4 tw-pb-8 tw-pt-10 md:tw-grid-cols-2 md:tw-gap-y-10 md:tw-px-8 lg:tw-grid-cols-[1.4fr_1fr_1.5fr_1.3fr] lg:tw-gap-0 lg:tw-px-6 lg:tw-pb-6 lg:tw-pt-8">
          {/* Brand */}


          <div className="tw-p-1 tw-text-left">
            <Link to="/" className="tw-my-5 tw-flex tw-justify-start">
              <img
                src="/img/g2.png"
                alt="Code of School Logo"
                className="tw-h-[50px] tw-w-[180px] tw-object-contain tw-object-left tw-brightness-105 md:tw-h-[70px] md:tw-w-[220px]"
              />
            </Link>
            <p className={`tw-max-w-[290px] tw-text-sm tw-leading-[1.85] max-md:tw-max-w-none ${textMuted}`}>
              Code of School empowers future tech innovators through hands-on training in coding, data science, AI, and full-stack development. Our practical, industry-driven curriculum ensures students gain job-ready skills and real-world project experience.
            </p>
            <div className="tw-flex tw-items-center tw-justify-start tw-gap-2.5 tw-py-2.5">
              {CERT_LOGOS.map((logo, i) => (
                <div
                  key={i}
                  className="tw-flex tw-h-[70px] tw-w-[70px] tw-items-center tw-justify-center tw-rounded-[15px] tw-bg-white tw-shadow-[0_4px_10px_rgba(0,0,0,0.2)] tw-transition-transform hover:-tw-translate-y-1.5"
                >
                  <img src={logo.src} alt={logo.alt} className="tw-h-auto tw-w-full" />
                </div>
              ))}
            </div>
            <p className="tw-text-[11px] tw-font-bold tw-tracking-[2px] tw-text-white/30">CERTIFICATION</p>
          </div>

          {/* Quick links */}
          <div className="tw-relative tw-p-4 tw-text-left lg:before:tw-absolute lg:before:tw-bottom-[10%] lg:before:tw-left-0 lg:before:tw-top-[10%] lg:before:tw-w-px lg:before:tw-bg-gradient-to-b lg:before:tw-from-transparent lg:before:tw-via-white/[0.07] lg:before:tw-to-transparent lg:before:tw-content-['']">
  <ColumnHeading>Quick Links</ColumnHeading>
  <ul className="tw-m-0 tw-flex tw-list-none tw-flex-col tw-items-start tw-gap-0.5 tw-p-0">
    {QUICK_LINKS.map((l) => (
      <li key={l.label}><FooterLink to={l.to}>{l.label}</FooterLink></li>
    ))}
    <li className="tw-mb-2 tw-mt-4 tw-text-[13px] tw-font-bold tw-uppercase tw-tracking-[1.5px] tw-text-white/30">
      Legal &amp; Info
    </li>
    {LEGAL_LINKS.map((l) => (
      <li key={l.label}><FooterLink to={l.to}>{l.label}</FooterLink></li>
    ))}
  </ul>
</div>

          {/* Offices */}
          <div className="tw-relative tw-p-4 tw-text-left lg:before:tw-absolute lg:before:tw-bottom-[10%] lg:before:tw-left-0 lg:before:tw-top-[10%] lg:before:tw-w-px lg:before:tw-bg-gradient-to-b lg:before:tw-from-transparent lg:before:tw-via-white/[0.07] lg:before:tw-to-transparent lg:before:tw-content-['']">
  <ColumnHeading>Connect With Us</ColumnHeading>
  {OFFICES.map((o) => (
    <div key={o.label}>
      <ContactRow icon={<PinIcon />}>
        <a
          href={o.map}
          target="_blank"
          rel="noopener noreferrer"
          className={`tw-text-[13.5px] tw-leading-[1.75] tw-no-underline tw-transition-colors hover:tw-text-[#f69415] ${textMuted}`}
        >
          <b className="tw-font-semibold tw-text-[#f69415]">{o.label}</b> {o.address}
        </a>
      </ContactRow>
      <ContactRow icon={<PhoneIcon />}>
        <ul className="tw-m-0 tw-my-1.5 tw-flex tw-list-none tw-justify-start tw-gap-2.5 tw-p-0">
          {o.phones.map((p, i) => (
            <li key={p}>
              <a
                href={`tel:${p}`}
                className={`tw-text-sm tw-no-underline tw-transition-colors hover:tw-text-[#f39b05] ${textMuted}`}
              >
                +91 {p.slice(0, 5)}-{p.slice(5)}
                {i < o.phones.length - 1 ? " ," : ""}
              </a>
            </li>
          ))}
        </ul>
      </ContactRow>
    </div>
  ))}
</div>

          {/* Get in touch */}
          <div className="tw-relative tw-p-4 tw-text-left lg:before:tw-absolute lg:before:tw-bottom-[10%] lg:before:tw-left-0 lg:before:tw-top-[10%] lg:before:tw-w-px lg:before:tw-bg-gradient-to-b lg:before:tw-from-transparent lg:before:tw-via-white/[0.07] lg:before:tw-to-transparent lg:before:tw-content-['']">
  <ColumnHeading>Get in Touch</ColumnHeading>
  <img src="/img/new-map.jpeg" alt="Code of School location map" className="tw-mt-4 tw-w-full tw-rounded-lg" />
  <ContactRow icon={<PhoneIcon />}>
    <a href={`tel:${MAIN_PHONE}`} className={`tw-my-1.5 tw-block tw-text-sm tw-no-underline hover:tw-text-[#f39b05] ${textMuted}`}>
      +91 9977-723-584
    </a>
  </ContactRow>
  <ContactRow icon={<MailIcon />}>
    <a href="mailto:thecodeofschool@gmail.com" className={`tw-my-1.5 tw-block tw-break-all tw-text-sm tw-no-underline hover:tw-text-[#f39b05] ${textMuted}`}>
      thecodeofschool@gmail.com
    </a>
  </ContactRow>
  <ContactRow icon={<ClockIcon />}>
    <ul className={`tw-m-0 tw-my-1.5 tw-list-none tw-p-0 tw-text-[12.5px] tw-leading-[1.7] ${textMuted}`}>
      <li><b>Office Time : </b>Mon–Sat&nbsp; 10:00 AM – 8:00 PM</li>
      <li>Sunday&nbsp;&nbsp;Closed</li>
    </ul>
  </ContactRow>
  <div className="tw-flex tw-flex-wrap tw-justify-start tw-gap-2 tw-pt-2">
    {SOCIALS.map((s) => (
      <a
        key={s.title}
        href={s.href}
        target="_blank"
        rel="noopener noreferrer"
        title={s.title}
        aria-label={s.title}
        className="tw-flex tw-h-[34px] tw-w-[34px] tw-items-center tw-justify-center tw-rounded-lg tw-border tw-border-white/[0.07] tw-bg-[#0e0e14] tw-text-white/95 tw-transition-all hover:-tw-translate-y-0.5 hover:tw-border-[#ff933a] hover:tw-text-[#ff933a] hover:tw-shadow-[0_6px_20px_rgba(255,107,26,0.18)] md:tw-h-[38px] md:tw-w-[38px] md:tw-rounded-[10px]"
      >
        <svg width="17" height="17" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d={s.path} /></svg>
      </a>
    ))}
  </div>
</div>
        </div>

        {/* Courses band */}

        <div className="tw-relative tw-z-[1] tw-mx-auto tw-max-w-[1320px] tw-border-y tw-border-white/[0.07] tw-p-4 tw-text-left">
          <h4 className="tw-mb-2.5 tw-text-base tw-font-semibold tw-uppercase tw-tracking-[2px] tw-text-[#f69415]">
            Courses We Offer
          </h4>
          <div className="tw-flex tw-flex-wrap tw-justify-start">
            {footerCourses.map((c, i) => (
              <Link
                key={c.name}
                to={c.to}
                className="tw-my-1 tw-mr-1 tw-text-[13.5px] tw-leading-[1.7] tw-text-white tw-no-underline tw-transition-colors hover:tw-text-[#f69415]"
              >
                {c.name}
                {i < footerCourses.length - 1 ? " |" : ""}
              </Link>
            ))}
          </div>
        </div>

        {/* Cities */}

        <div className="tw-relative tw-z-[1] tw-mx-auto tw-max-w-[1320px] tw-p-4 tw-text-left">
          <h4 className="tw-mb-2.5 tw-text-[15px] tw-font-bold tw-uppercase tw-tracking-[1.5px] tw-text-[#f69415]">
            Join our courses online, designed for your city
          </h4>
          <p className="tw-flex tw-flex-wrap tw-justify-start tw-gap-x-1.5 tw-text-[13.5px] tw-leading-[1.9] tw-text-white">
            {cities.map((c, i) => (
              <span key={c.name}>
                <Link to={c.to} className="tw-text-white tw-no-underline hover:tw-text-[#f69415]">
                  {c.name}
                </Link>
                {i < cities.length - 1 ? " |" : ""}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Copyright */}
      <div className="tw-bg-[#070713] tw-px-5 tw-py-4 tw-text-center">
        <p className="tw-m-0 tw-text-[12.5px] tw-font-normal tw-text-[#928e8e]">
          Copyright © {new Date().getFullYear()} Code of School All rights reserved
        </p>
      </div>
    </>
  );
}