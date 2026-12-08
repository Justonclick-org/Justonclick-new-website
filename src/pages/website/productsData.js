// Product catalogue shown on /products and /products/:slug.
import {
  BarChart3,
  Boxes,
  Bell,
  Building2,
  CalendarCheck,
  ClipboardList,
  Cpu,
  FileText,
  FolderKanban,
  History,
  HelpCircle,
  KanbanSquare,
  LayoutDashboard,
  ListChecks,
  Image as ImageIcon,
  Lock,
  Search,
  ShoppingCart,
  ShieldCheck,
  Sparkles,
  Target,
  Truck,
  UserCircle,
  Users,
  Wallet,
} from "lucide-react";
import hrmsShot from "../../components/assets/products/hrms-home.jpg";
import sprinteloraShot from "../../components/assets/products/sprintelora-signin.jpg";
import doceloraShot from "../../components/assets/products/docelora-signin.jpg";

const HRMS = {
  id: "hrms",
  slug: "hrms-payroll",
  shortName: "HRMS & Payroll",
  seoTitle: "Justonclick HRMS & Payroll: Product Overview",
  seoDescription:
    "HRMS & Payroll by Justonclick: geo-fenced attendance, leave, payroll with PF, ESI, PT and TDS, recruitment and self-service on web and Android.",
  moreLinks: [
    { label: "All HRMS features", url: "https://hrms.justonclick.in/features" },
    { label: "HRMS pricing", url: "https://hrms.justonclick.in/pricing" },
    { label: "How it works", url: "https://hrms.justonclick.in/how-it-works" },
  ],
  tone: "blue",
  name: "Justonclick HRMS & Payroll",
  tagline: "One platform for people, attendance, and pay.",
  summary:
    "Hiring, attendance, leave, performance and payroll in one secure platform. HR works for any organization; payroll follows Indian rules (PF, ESI, PT, TDS).",
  url: "https://hrms.justonclick.in/",
  status: "In production",
  operatingSystem: "Web, Android",
  screenshot: hrmsShot,
  shotLabel: "home page",
  cta: "Open HRMS App",
  modules: [
    {
      icon: UserCircle,
      title: "Core HR & Self-Service",
      text: "Employee records, org structure and org chart, plus a self-service portal so employees get answers without asking HR.",
    },
    {
      icon: CalendarCheck,
      title: "Attendance & Leave",
      text: "Web and mobile punches with geo-fencing, face verification, regularization and WFH requests, plus leave types, balances and holidays.",
    },
    {
      icon: Wallet,
      title: "Payroll & Statutory Compliance",
      text: "Salary structures, a preview-then-lock monthly run, PF, ESI, professional tax and TDS, and payslips published to employees.",
    },
    {
      icon: Users,
      title: "Recruitment (ATS)",
      text: "Job openings, CV import, interviews, offers and joining, with offer and appointment letters generated in the platform.",
    },
    {
      icon: Target,
      title: "Performance & Learning",
      text: "Goals, reviews, appraisals and probation, alongside a course catalogue with enrolment and quizzes.",
    },
    {
      icon: ClipboardList,
      title: "Expenses, Assets & Exit",
      text: "Expense claims with receipts and advances, asset inventory and assignment, and resignation through to full and final settlement.",
    },
    {
      icon: Sparkles,
      title: "Engagement & Helpdesk",
      text: "Recognition, an activity feed, surveys and rewards, plus a helpdesk for employee tickets and grievances.",
    },
    {
      icon: BarChart3,
      title: "HR Analytics & Reports",
      text: "Attendance, leave, headcount and attrition trends, with HR, payroll and statutory reports ready to export.",
    },
    {
      icon: Lock,
      title: "Security & Audit",
      text: "Access profiles control modules, records and salary visibility; every sensitive action is written to the audit log.",
    },
  ],
  roles: [
    "Employee: punches, leave, payslips and self-service",
    "Manager: team attendance and approvals",
    "HR: employee lifecycle, recruitment and policies",
    "Finance: payroll runs, disbursement and statutory filing",
    "Org Admin: settings, geo-fence, access profiles",
    "Auditor: read-only review of activity logs",
  ],
  integrations: [
    "Biometric attendance devices",
    "PF ECR and ESIC exports for filing",
    "Bank disbursement of salaries",
    "Payroll journal export for accounting",
  ],
  benefits: [
    "Attendance, leave and statutory deductions flow into one monthly payroll run",
    "PF, ESI, professional tax and TDS calculated in every payroll run",
    "Attendance verified by geo-fence and face check feeds straight into pay",
    "One employee record shared by every module, on web and Android",
  ],
  bestFor: [
    "Growing SMEs running payroll on spreadsheets",
    "Multi-location teams that need consistent HR policy",
    "Organizations with field or hybrid staff who punch in on mobile",
  ],
  security:
    "Each organization's data is isolated from every other. Access profiles decide which modules people open, which records they reach and whether they see salaries and bank details, and sensitive actions are recorded in the audit log.",
  faqs: [
    {
      q: "Can this scale to multiple office locations?",
      a: "Yes. Attendance rules and geo-fences are set per office while payroll and compliance stay centralized.",
    },
    {
      q: "Is there a mobile app?",
      a: "Yes. The Android app gives every role the same HR on the move: employees punch in and out, apply for leave and download payslips; managers approve requests.",
    },
    {
      q: "Which statutory deductions are handled?",
      a: "PF, ESI, professional tax and TDS are worked out in the payroll run, with PF ECR and ESIC exports ready for filing.",
    },
    {
      q: "Is our data kept separate from other companies?",
      a: "Yes. Every organization's data is isolated, and salary and bank details are visible only to the access profiles allowed to see them.",
    },
  ],
};

const SPRINTELORA = {
  id: "sprintelora",
  slug: "sprintelora",
  seoTitle: "Sprintelora: Sprint & Project Management Tool | Justonclick",
  seoDescription:
    "Justonclick Sprintelora: plan sprints from a ranked backlog, track work on a live Scrum or Kanban board, and sign in with your Justonclick HRMS account.",
  tone: "orange",
  name: "Justonclick Sprintelora",
  shortName: "Sprintelora",
  tagline: "Every project, sprint and task, in one place.",
  summary:
    "Project and work management for teams that already run on Justonclick: plan sprints from a ranked backlog, track every work item on a live board, and sign in with the same account you use for HRMS.",
  url: "https://sprintelora.justonclick.in/",
  status: "Live · HRMS sign-in",
  operatingSystem: "Web",
  screenshot: sprinteloraShot,
  shotLabel: "sign-in page",
  cta: "Open Sprintelora",
  modules: [
    {
      icon: LayoutDashboard,
      title: "Your Work",
      text: "A personal home with items assigned to you, in progress, due this week and overdue, plus the projects you belong to.",
    },
    {
      icon: FolderKanban,
      title: "Scrum & Kanban Projects",
      text: "Create Scrum or Kanban projects with a short key, keep them private to members or open to everyone allowed to use Sprintelora.",
    },
    {
      icon: ListChecks,
      title: "Backlog & Sprint Planning",
      text: "Active and planned sprints above a ranked backlog; drag items to rank or plan them, then start and complete sprints.",
    },
    {
      icon: KanbanSquare,
      title: "Live Board",
      text: "Drag work between statuses, and filter the board by search, person, label or only your own items.",
    },
    {
      icon: ClipboardList,
      title: "Work Items & Epics",
      text: "Summary, description, subtasks, assignee, priority, epic, sprint, labels, due date and estimate, with comments and full history.",
    },
    {
      icon: Bell,
      title: "Notifications & Mentions",
      text: "An in-app bell plus emails for assignments, @mentions, new projects and due dates; watch any item to follow it.",
    },
    {
      icon: Search,
      title: "Search & Quick Create",
      text: "Find anything from the top bar (Ctrl+K) and create items from anywhere; forms open in a side panel that won't lose your changes.",
    },
    {
      icon: Users,
      title: "Members & Project Roles",
      text: "Project Admin, Member and Viewer roles in each project; Org Admins see every project and can take one over.",
    },
    {
      icon: ShieldCheck,
      title: "Access from HRMS",
      text: "The Org Admin decides in HRMS Users & Access who may use Sprintelora and who may create projects.",
    },
  ],
  roles: [
    "Org Admin: switches access on and sees every project",
    "Project Admin: settings, members and sprints",
    "Member: creates and works on items",
    "Viewer: follows progress, read-only",
  ],
  integrations: [
    "One sign-in with your Justonclick HRMS account",
    "People and access managed in HRMS Users & Access",
    "Email notifications for assignments, mentions and due dates",
  ],
  benefits: [
    "Sprints, backlog and board in one place instead of spreadsheets and chat threads",
    "Everyone sees what they own, what's due this week and what's overdue",
    "No separate user list to maintain: your HRMS team is already there",
    "Works in the browser on desktop and at phone width",
  ],
  bestFor: [
    "Teams already using Justonclick HRMS & Payroll",
    "Software, marketing and operations teams running sprints or Kanban",
    "Organizations that want project access tied to their HR records",
  ],
  security:
    "Each organization's data is kept separate. Private projects and their boards are visible to members only, roles are set per project, and the Org Admin controls in HRMS who may use Sprintelora at all.",
  faqs: [
    {
      q: "Do we need a separate account?",
      a: "No. Sprintelora uses the same company code and sign-in as Justonclick HRMS & Payroll.",
    },
    {
      q: "Does it support Scrum and Kanban?",
      a: "Yes. Each project is created as Scrum (backlog and sprints) or Kanban (a continuous board).",
    },
    {
      q: "How is it switched on for our organization?",
      a: "Sprintelora is added to your organization's plan, then your Org Admin chooses who may use it and who may create projects.",
    },
    {
      q: "Is there a mobile app?",
      a: "Sprintelora runs in the browser and works at phone width today. A dedicated mobile app is planned after the web product.",
    },
  ],
};

const DOCELORA = {
  id: "docelora",
  slug: "docelora",
  seoTitle: "Docelora: Knowledge Base & Policy Software | Justonclick",
  seoDescription:
    "Docelora by Justonclick: policies, guides and team notes in spaces, with version history, read-and-accept tracking and one HRMS sign-in.",
  tone: "blue",
  name: "Justonclick Docelora",
  shortName: "Docelora",
  tagline: "Your organization's knowledge, in one place.",
  summary:
    "A knowledge base for policies, guides, how-tos and team notes, organised in spaces, with every change kept as a version and the same sign-in as your HRMS account.",
  url: "https://docelora.justonclick.in/",
  status: "Live · HRMS sign-in",
  operatingSystem: "Web",
  screenshot: doceloraShot,
  shotLabel: "sign-in page",
  cta: "Open Docelora",
  modules: [
    {
      icon: Building2,
      title: "Spaces & Page Tree",
      text: "Spaces for each team or topic, with a page tree you expand, reorder and move by dragging, and a space overview.",
    },
    {
      icon: FileText,
      title: "Rich Editor & Templates",
      text: "A full-width editor with a \"/\" block menu, @mentions, autosave and built-in or space templates for new pages.",
    },
    {
      icon: History,
      title: "Versions & Publishing",
      text: "Publish with a note and notify watchers; view, compare and restore any earlier version of a page.",
    },
    {
      icon: ListChecks,
      title: "Read & Accept",
      text: "Ask everyone, chosen people or departments to read and accept a page, with due dates, reminders and a CSV of who has accepted.",
    },
    {
      icon: HelpCircle,
      title: "Comments & Inline Comments",
      text: "Comment under a page or on selected text, reply, mention colleagues, and resolve or reopen threads.",
    },
    {
      icon: Search,
      title: "Search, Labels & Status",
      text: "Search with highlights and filters for space, author and date; organise pages with labels and a status.",
    },
    {
      icon: ImageIcon,
      title: "Images, Files & Export",
      text: "Add images and file attachments to pages, and export a published page to PDF or Word.",
    },
    {
      icon: Lock,
      title: "Restrictions & Departments",
      text: "Limit who can view or edit a page to people and HRMS departments, or give a whole department a role in a space.",
    },
    {
      icon: Bell,
      title: "Notifications & Watching",
      text: "A bell with Direct and Watching tabs, email alerts, and watch a page or a whole space to stay informed.",
    },
  ],
  roles: [
    "Org Admin: switches access on and sees every space",
    "Space Admin: members, settings, templates and archive",
    "Editor: writes and publishes pages",
    "Commenter: reads and comments",
    "Reader: reads published pages",
  ],
  integrations: [
    "One sign-in with your Justonclick HRMS account",
    "HRMS departments for page restrictions and space roles",
    "Export to PDF and Word",
    "Email notifications and read-and-accept requests",
  ],
  benefits: [
    "Policies and handbooks in one place, with the current version always clear",
    "Proof of who has read and accepted a policy, ready to export",
    "Page-level restrictions keep sensitive pages to the right people",
    "No separate user list: your HRMS team and departments are already there",
  ],
  bestFor: [
    "HR teams publishing policies and handbooks",
    "Teams documenting processes, how-tos and onboarding guides",
    "Organizations already using Justonclick HRMS & Payroll",
  ],
  security:
    "Each organization's data is kept separate. Spaces can be limited to members, pages can be restricted to people or departments, and attached files are served only to people who are allowed to read the page.",
  faqs: [
    {
      q: "Do we need a separate account?",
      a: "No. Docelora uses the same company code and sign-in as Justonclick HRMS & Payroll.",
    },
    {
      q: "Can we see who has read a policy?",
      a: "Yes. Read & Accept asks people to accept a page and tracks who has and hasn't, with reminders and a CSV export.",
    },
    {
      q: "Can we restore an older version of a page?",
      a: "Yes. Every edit, publish and restore is kept in the page history, and you can compare two versions or restore one.",
    },
    {
      q: "How is it switched on for our organization?",
      a: "Docelora is added to your organization's plan, then your Org Admin chooses who may use it and who may create spaces.",
    },
  ],
};

export const PRODUCTS = [HRMS, SPRINTELORA, DOCELORA];

export const productPath = (p) => `/products/${p.slug}`;
export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);

export const ROADMAP = [
  {
    icon: ShoppingCart,
    title: "Procurement Management System",
    text: "A standalone vendor and purchase-order management product, extending the Procurement Solutions service line into a packaged product.",
  },
  {
    icon: Cpu,
    title: "ERP",
    text: "A modular enterprise resource planning product, extending the ERP & CRM Development service line into a packaged product.",
  },
  {
    icon: Users,
    title: "CRM",
    text: "A customer relationship management product built for sales and account teams that need pipeline and relationship tracking without enterprise CRM overhead.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    text: "Stock, warehouse, and order visibility software for businesses currently tracking inventory manually or across spreadsheets.",
  },
  {
    icon: Truck,
    title: "Vendor Portal",
    text: "A self-service portal for vendors to submit quotes, track purchase orders, and manage their own profile, complementing Procurement Solutions.",
  },
  {
    icon: Building2,
    title: "Construction Management Platform",
    text: "Project, procurement, and workforce tracking built for the construction industry.",
  },
];
