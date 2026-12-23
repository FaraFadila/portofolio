// Semua isi web ada di sini. Sumber: referensi/konten.md + slide proyek.
import inventoSignin from "./assets/projects/invento-mobile-signin.webp";
import inventoDashboard from "./assets/projects/invento-mobile-dashboard.webp";
import inventoStock from "./assets/projects/invento-mobile-stock.webp";
import inventoWarehouse from "./assets/projects/invento-mobile-warehouse.webp";
import landingHome from "./assets/projects/invento-landing-home.webp";
import landingFeatures from "./assets/projects/invento-landing-features.webp";
import landingTeam from "./assets/projects/invento-landing-team.webp";
import landingContact from "./assets/projects/invento-landing-contact.webp";
import adminDashboard from "./assets/projects/invento-admin-dashboard.webp";
import adminStock from "./assets/projects/invento-admin-stock.webp";
import adminWarehouse from "./assets/projects/invento-admin-warehouse.webp";
import adminAddProduct from "./assets/projects/invento-admin-add-product.webp";
import tbLogin from "./assets/projects/tb-trace-login.webp";
import tbHomePatient from "./assets/projects/tb-trace-home-patient.webp";
import tbHomeDoctor from "./assets/projects/tb-trace-home-doctor.webp";
import tbMap from "./assets/projects/tb-trace-map.webp";
import tbNews from "./assets/projects/tb-trace-news.webp";
import roomLogin from "./assets/projects/room-booking-login.webp";
import roomDashboard from "./assets/projects/room-booking-dashboard.webp";
import roomCreate from "./assets/projects/room-booking-create-booking.webp";
import fuzzyTemperature from "./assets/projects/fuzzy-temperature.webp";
import fuzzyAge from "./assets/projects/fuzzy-age.webp";
import certFlutter from "./assets/cert-flutter.webp";
import certAws from "./assets/cert-aws.webp";

export const profile = {
  name: "Fara Fadila Putri Effendi",
  shortName: "Fara",
  role: "UI/UX Designer & Developer",
  bio: "Computer Science student with experience in UI/UX design and software development for web and mobile applications. Skilled in designing intuitive interfaces, implementing application features, and developing user-focused digital solutions.",
  email: "farafadilaputrieffendi@gmail.com",
  github: "https://github.com/FaraFadila",
  education: {
    major: "Informatics Engineering",
    school: "Electronic Engineering Polytechnic Institute of Surabaya (PENS)",
    schoolShort: "PENS",
    period: "2024 – now",
  },
};

export const heroWords = ["Designer", "Developer", "Mobile", "Web"] as const;

export const heroPhrases = [
  "Designing intuitive interfaces",
  "Building web & mobile apps",
  "Developing user-focused solutions",
];

export type Accent = "pink" | "lavender" | "peach";

export const skills: { title: string; area: string; tools: string; accent: Accent; icon: "pen" | "phone" | "code" }[] = [
  { title: "Designer", area: "UI/UX Design", tools: "Figma", accent: "pink", icon: "pen" },
  { title: "Mobile", area: "Mobile Development", tools: "Flutter", accent: "lavender", icon: "phone" },
  { title: "Web", area: "Web Development", tools: "PHP, JavaScript, TypeScript", accent: "peach", icon: "code" },
];

export const stats = [
  { value: 6, suffix: "", label: "Projects" },
  { value: 2, suffix: "", label: "Certifications" },
  { value: 3, suffix: "", label: "Tech fields" },
  { value: 2024, suffix: "", label: "Started at PENS", from: 2000 },
];

export const tools = ["Figma", "Flutter", "PHP", "JavaScript", "TypeScript", "React", "Vite", "Tailwind CSS", "Recharts"];

export type Project = {
  slug: string;
  category: string;
  name: string;
  role: string;
  year: string;
  summary: string;
  description: string;
  tech?: string[];
  link?: { href: string; label: string };
  accent: Accent;
  /** Screenshots, shown on the card and in the detail dialog. */
  screens?: { src: string; alt: string }[];
  /** Frame for the screenshots; defaults to "phone". */
  device?: "phone" | "browser";
};

export const projects: Project[] = [
  {
    slug: "invento-mobile",
    category: "Mobile App",
    name: "Invento",
    role: "UI/UX Designer",
    year: "2026",
    summary: "Centralized mobile inventory management across multiple warehouses.",
    description:
      "Invento is a centralized mobile-based inventory management platform designed to streamline stock management, warehouse organization, and product distribution across multiple storage locations. The application integrates an interactive dashboard for monitoring inventory levels, warehouse stock availability, and recent activities, providing users with a clear overview of their inventory in one place. It also features product organization by warehouse, allowing users to manage and monitor product availability across different storage locations efficiently. By centralizing inventory information into a single platform, Invento simplifies stock monitoring and improves the efficiency of multi-warehouse management. The interface was designed with a clean and intuitive approach, focusing on structured information presentation, easy navigation, and real-time inventory visibility to support more efficient and organized stock management.",
    link: { href: "https://play.google.com/store/apps/details?id=com.invento.invento_mobile_app", label: "Get it on Google Play" },
    accent: "lavender",
    screens: [
      { src: inventoSignin, alt: "Invento sign-in screen" },
      { src: inventoDashboard, alt: "Invento dashboard with product, warehouse and activity summaries" },
      { src: inventoStock, alt: "Invento stock list with product barcodes and quantities" },
      { src: inventoWarehouse, alt: "Invento warehouse list" },
    ],
  },
  {
    slug: "invento-landing",
    category: "Landing Page",
    name: "Invento",
    role: "Full-Stack Developer",
    year: "2026",
    summary: "Responsive website introducing the core features of Invento.",
    description:
      "Invento Landing Page is a responsive web platform developed to introduce and showcase the core features of the Invento inventory management application. The website provides an overview of the platform and presents key functionalities, including Inventory Management, Warehouse Management, and Analytics Dashboard, allowing visitors to understand how Invento supports efficient stock and warehouse operations. The landing page is structured with dedicated feature sections that combine concise descriptions, interface previews, and clear visual hierarchy to effectively communicate the application's capabilities. Designed with a clean, modern, and responsive interface, the website focuses on usability, product presentation, and consistent visual identity across different screen sizes.",
    link: { href: "https://invento.my.id", label: "Visit invento.my.id" },
    accent: "pink",
    device: "browser",
    screens: [
      { src: landingHome, alt: "Invento landing page hero: Maximize Your Inventory Productivity" },
      { src: landingFeatures, alt: "Invento features section with Transaction, Approval, History and Report tabs" },
      { src: landingTeam, alt: "Invento Meet Our Team section" },
      { src: landingContact, alt: "Invento contact section and footer" },
    ],
  },
  {
    slug: "invento-admin",
    category: "Admin Web",
    name: "Invento",
    role: "Frontend Developer & UI/UX Designer",
    year: "2026",
    summary: "Multi-tenant, multi-warehouse admin dashboard with analytics and reports.",
    description:
      "Invento Admin Web is a web-based dashboard developed for administrators of the Invento warehouse management system, supporting multi-tenant and multi-warehouse operations. The platform provides an analytics dashboard summarizing total products, slow-moving items, stockout items, and active warehouses, along with an inventory trend chart for stock in, stock out, and transfers. Administrators can manage products and categories, import product data in bulk from spreadsheets, organize warehouses and suppliers, manage employee accounts, and track transaction history with exportable Excel and PDF reports. The interface was designed with a clean and structured approach, focusing on clear data visualization, consistent visual identity with the Invento mobile app, and efficient navigation for daily administrative tasks.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    link: { href: "https://app.invento.my.id", label: "Visit app.invento.my.id" },
    accent: "peach",
    device: "browser",
    screens: [
      { src: adminDashboard, alt: "Invento admin dashboard with summary cards and inventory trend chart" },
      { src: adminStock, alt: "Invento admin stock management with product cards and filters" },
      { src: adminWarehouse, alt: "Invento admin warehouse management" },
      { src: adminAddProduct, alt: "Invento admin Add product form" },
    ],
  },
  {
    slug: "tb-trace",
    category: "Mobile App",
    name: "TB-Trace",
    role: "UI/UX Designer & Full-Stack Developer",
    year: "2026",
    summary: "Monitoring and managing tuberculosis patient data across Surabaya.",
    description:
      "TB-Trace is a mobile healthcare platform developed to support the monitoring and management of tuberculosis (TB) patient data across Surabaya. The application provides an integrated system for monitoring patient information, visualizing patient locations through an interactive map, and accessing healthcare-related data in a centralized platform. In addition to supporting healthcare monitoring, TB-Trace provides patients with educational content and informative news about tuberculosis, helping improve their knowledge and awareness throughout their treatment journey. The platform combines patient monitoring, location-based healthcare data, and educational features into a single mobile application. The interface was designed with a clean and accessible approach, prioritizing clear information hierarchy, intuitive navigation, and ease of use for both healthcare personnel and patients.",
    link: { href: "https://github.com/FaraFadila/new-tb-trace", label: "View on GitHub" },
    accent: "pink",
    screens: [
      { src: tbLogin, alt: "TB-Trace login screen" },
      { src: tbHomePatient, alt: "TB-Trace patient home with location risk status, quick actions and TB articles" },
      { src: tbMap, alt: "TB-Trace map with patient locations over a risk heatmap" },
      { src: tbHomeDoctor, alt: "TB-Trace doctor home with active cases, alerts and symptom trends" },
      { src: tbNews, alt: "TB-Trace news list with verified TB articles" },
    ],
  },
  {
    slug: "room-booking",
    category: "Admin Web",
    name: "Room Booking",
    role: "Lead Full-Stack Developer",
    year: "2026",
    summary: "Room reservation and management system with an admin dashboard.",
    description:
      "Admin Web: Room Booking is a web-based room management and booking system developed to simplify the process of reserving and managing rooms within an organization. The platform provides an administrative interface for managing room booking data, monitoring reservation schedules, and keeping track of room availability through a centralized dashboard. Users can submit room booking requests by providing relevant information such as the selected room, date, time, and booking details, while administrators can review and manage reservations efficiently. The system is designed to reduce manual booking processes and provide a more structured way of organizing room usage. The interface was developed with a clean and straightforward approach, focusing on usability, clear information hierarchy, and efficient management of booking data for administrators.",
    link: { href: "https://github.com/FaraFadila/2026-room-booking-backend", label: "View on GitHub" },
    accent: "lavender",
    device: "browser",
    screens: [
      { src: roomDashboard, alt: "PENS Room Booking dashboard with booking totals by status and the bookings table" },
      { src: roomCreate, alt: "PENS Room Booking Create Booking form" },
      { src: roomLogin, alt: "PENS Room Booking login page" },
    ],
  },
  {
    slug: "fuzzy-logic",
    category: "AI Project",
    name: "Fuzzy Logic-Based Skills Classification System",
    role: "Software / AI Developer",
    year: "2026",
    summary: "Classification with fuzzy sets, membership functions and fuzzy inference.",
    description:
      "Fuzzy-Based Personal Skills Assessment is an artificial intelligence project that demonstrates the implementation of Fuzzy Logic for classification. The system applies fuzzy sets, membership functions, and fuzzy inference to process input variables such as temperature and age, resulting in classifications based on predefined rules. The application provides visual representations of membership functions and classification results, making the fuzzy processing flow easier to understand. Developed as part of an Artificial Intelligence course, this project focuses on applying the Fuzzy method to handle values that may belong to multiple categories with different membership degrees, demonstrating how fuzzy logic can be used to produce flexible and interpretable classification results.",
    accent: "peach",
    device: "browser",
    screens: [
      { src: fuzzyTemperature, alt: "Fuzzy Temperature Classification: membership bars and membership function chart for 28 degrees" },
      { src: fuzzyAge, alt: "Fuzzy Age Classification: membership bars and membership function chart for age 43" },
    ],
  },
];

export const experience = {
  title: "Committee Member — Liaison Officer",
  event: "OSPEK (student orientation)",
  points: [
    "Assisted in coordinating and guiding new students throughout the orientation program.",
    "Served as a communication bridge between participants and the organizing committee.",
    "Provided information, guidance, and assistance to ensure smooth event activities.",
    "Helped maintain participant engagement and supported the overall event coordination.",
  ],
};

export const certificates = [
  {
    title: "Mobile Development Flutter",
    issuer: "Sekolah Beta Intensif Hacker · Gerakan Nasional 1000 Startup Digital",
    date: "Nov 2023",
    image: certFlutter,
  },
  {
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "AWS Academy · 20 course hours",
    date: "May 2026",
    image: certAws,
    verify: "https://www.credly.com/go/vYOwQUPL",
  },
];
