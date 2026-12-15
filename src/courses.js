// Single source of truth for the header dropdown and footer course lists.
// Paths match the generated routes (with .html).

export const categories = [
  { key: "all", label: "All" },
  { key: "web", label: "Web Dev" },
  { key: "language", label: "Languages" },
  { key: "app", label: "Mobile.Dev" },
  { key: "ai", label: "Data & AI" },
  { key: "other", label: "Other" },
];

export const coursesByCategory = {
  all: [
    { name: "Digital Marketing", to: "/digital_marketing.html" },
    { name: "Digital Marketing with AI", to: "/digital_marketing_with_ai.html" },
    { name: "Python Full Stack", to: "/python_full_stack.html" },
    { name: "Python AI and ML", to: "/python_ai_and_ml_course.html" },
    { name: "MERN Stack", to: "/mern_stack.html" },
    { name: "MEAN Stack", to: "/mean_stack.html" },
    { name: "Data Analysis", to: "/data_analysis.html" },
    { name: "Data Science with AI", to: "/data_science.html" },
    { name: "Video Editing", to: "/video_editing.html" },
    { name: "Graphics & Video Editing", to: "/graphics_design_video_editing.html" },
    { name: "Graphics Design", to: "/graphics_design_course.html" },
    { name: "C & C++", to: "/C_and_C++.html" },
    { name: "Java Full Stack", to: "/java_full_stack.html" },
    { name: "Java Core & Advanced", to: "/java_core_and_advanced.html" },
    { name: "C, C++ & DSA", to: "/dsa.html" },
    { name: "Java & DSA", to: "/java_dsa_course.html" },
    { name: "React", to: "/frontend_with_react.html" },
    { name: "Python with Django", to: "/django.html" },
    { name: "PHP Core & Advanced", to: "/php.html" },
  ],
  web: [
    { name: "MERN Stack", to: "/mern_stack.html" },
    { name: "MEAN Stack", to: "/mean_stack.html" },
    { name: "React", to: "/frontend_with_react.html" },
    { name: "PHP Core & Advanced", to: "/php.html" },
    { name: "Python with Django", to: "/django.html" },
    { name: "Java Full Stack", to: "/java_full_stack.html" },
    { name: "Python Full Stack", to: "/python_full_stack.html" },
  ],
  language: [
    { name: "C & C++", to: "/C_and_C++.html" },
    { name: "Java Core & Advanced", to: "/java_core_and_advanced.html" },
    { name: "C, C++ with DSA", to: "/dsa.html" },
    { name: "Java & DSA", to: "/java_dsa_course.html" },
  ],
  app: [
    // your old script pointed to react_course.html, which is not in your routes
    { name: "React", to: "/frontend_with_react.html" },
  ],
  ai: [
    { name: "Python AI and ML", to: "/python_ai_and_ml_course.html" },
    { name: "Data Science with AI", to: "/data_science.html" },
    { name: "Machine Learning", to: "/machine_learning.html" },
  ],
  other: [
    { name: "Digital Marketing", to: "/digital_marketing.html" },
    { name: "Digital Marketing with AI", to: "/digital_marketing_with_ai.html" },
    { name: "Video Editing", to: "/video_editing.html" },
    { name: "Graphics & Video Editing", to: "/graphics_design_video_editing.html" },
  ],
};

export const footerCourses = [
  { name: "Digital Marketing Course", to: "/digital_marketing.html" },
  { name: "UI UX Design Course", to: "/ui_ux_design.html" },
  { name: "Data Science Course", to: "/data_science.html" },
  { name: "Video Editing Course", to: "/video_editing.html" },
  { name: "Python Full Stack Course", to: "/python_full_stack.html" },
  { name: "Python Programming Course", to: "/python.html" },
  { name: "Frontend Development With React & Angular Course", to: "/frontend_with_react.html" },
  { name: "WordPress Development Course", to: "/wordpress_development.html" },
  { name: "Python With Django Course", to: "/django.html" },
  { name: "MERN Stack Course", to: "/mern_stack.html" },
  { name: "Mobile App Development Course", to: "/reactnative.html" },
  { name: "Business Development & Sales Training Course", to: "/business_development_executive.html" },
  { name: "Data Structures & Algorithms Course", to: "/dsa.html" },
  { name: "Machine Learning Course", to: "/machine_learning.html" },
  { name: "PHP Core & Advanced Course", to: "/php.html" },
];

export const cities = [
  "Delhi", "Bhopal", "Pune", "Mumbai", "Lucknow", "Ahmedabad", "Dewas", "Indore",
  "Ujjain", "Harda", "Mhow", "Hoshangabad", "Seoni Malwa", "Sehore", "Sagar", "Dhar",
  "Jabalpur", "Satna", "Gwalior", "Chennai", "Udaipur", "Surat", "Jaipur", "Chandigarh",
  "Nagpur", "Noida", "Kanpur", "Kota", "Varanasi", "Gurgaon", "Patna", "Amritsar",
  "Thane", "Agra", "Srinagar", "Navi Mumbai", "Vadodara", "Nashik",
].map((name) => ({
  name,
  to: `/citys/courses_in_${name.toLowerCase().replace(/\s+/g, "_")}.html`,
}));