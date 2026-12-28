import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  BookOpen,
  PenTool,
  Printer,
  CheckCircle2,
  X,
  ShieldCheck,
  Sparkles,
  MapPin,
  CreditCard,
  Smartphone,
  Clock,
  PackageCheck,
  Layers,
  ChevronDown,
  Menu,
  Plus,
  LayoutGrid,
  TrendingUp,
  Briefcase,
  BookMarked,
  GraduationCap,
  Feather,
  Wallet,
  BookOpenCheck,
  Headphones,
  Play,
  Pause,
  Volume2,
  Shirt,
  Image as ImageIcon,
  FileSpreadsheet,
  Sticker,
  Palette,
  AlertTriangle,
  ClipboardCheck,
  Scale,
  Megaphone,
  Send,
  Gavel,
  FileSignature,
  Lock,
  RefreshCw,
  Globe,
  FileCheck2,
  Award,
  UserCircle,
  Heart,
  Users,
  Home,
  Flame,
  Church,
  Download,
  Trash2,
} from "lucide-react";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected rendering error occurred.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-slate-900 border border-amber-400/40 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5 text-amber-400 font-extrabold text-lg">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <span>ONE POINT NINE Recovery</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: "" })}
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const INITIAL_BOOKS = [
  {
    id: "BK-001",
    title: "Forged",
    author: "Joseph Mutale",
    genre: "Personal Growth",
    isbn13: "978-9982-00-147-2",
    isbnType: "ONE POINT NINE ISBN",
    ebookPriceZmw: 147,
    hardcopyPriceZmw: 295,
    audiobookPriceZmw: 120,
    audioDuration: "6h 15m",
    narrator: "Joseph Mutale",
    pages: 214,
    description:
      "A seven-chapter guide to renewing the mind, dismantling strongholds, breaking generational family scripts, and sustaining a new standard.",
    coverColor: "from-slate-900 via-indigo-950 to-slate-950",
    accentText: "text-amber-300",
    emblem: "FORGED • VII",
  },
  {
    id: "BK-002",
    title: "Copperbelt Dawn",
    author: "Chipo Mwansa",
    genre: "Fiction",
    isbn13: "978-9982-12-401-8",
    isbnType: "Author ISBN",
    ebookPriceZmw: 95,
    hardcopyPriceZmw: 220,
    audiobookPriceZmw: 85,
    audioDuration: "8h 40m",
    narrator: "Chipo Mwansa",
    pages: 288,
    description:
      "Set between Kitwe and Lusaka, a gripping novel about family resilience, ambition, and rediscovering home.",
    coverColor: "from-indigo-950 via-slate-900 to-slate-950",
    accentText: "text-amber-200",
    emblem: "NOVEL",
  },
  {
    id: "BK-003",
    title: "The Lusaka Entrepreneur",
    author: "Bwalya Phiri",
    genre: "Business",
    isbn13: "978-9982-55-882-1",
    isbnType: "Author ISBN",
    ebookPriceZmw: 120,
    hardcopyPriceZmw: 260,
    audiobookPriceZmw: 100,
    audioDuration: "5h 30m",
    narrator: "Bwalya Phiri",
    pages: 196,
    description:
      "Practical frameworks for building, pricing, and scaling profitable small businesses in Zambia.",
    coverColor: "from-slate-800 via-slate-900 to-indigo-950",
    accentText: "text-amber-400",
    emblem: "BUSINESS",
  },
];

const PRINT_STAGES = [
  "Queued",
  "Pre-Press",
  "Printing",
  "Binding & QA",
  "Ready for Dispatch",
  "Dispatched",
];

const CATEGORY_GROUPS = [
  "All",
  "Core",
  "Relationships & Home",
  "Business & Leadership",
  "Faith & Ministry",
  "Learning & Growth",
];

const CATEGORY_META = [
  { name: "All", group: "All", icon: LayoutGrid, desc: "Browse entire catalog" },
  { name: "Personal Growth", group: "Core", icon: TrendingUp, desc: "Mindset & leadership" },
  { name: "Fiction", group: "Core", icon: Feather, desc: "Zambian novels & stories" },
  { name: "Business", group: "Core", icon: Briefcase, desc: "Enterprise & finance" },
  { name: "Marriage", group: "Relationships & Home", icon: Heart, desc: "Covenant & partnership" },
  { name: "Parenting", group: "Relationships & Home", icon: Users, desc: "Raising thriving children" },
  { name: "Singlehood", group: "Relationships & Home", icon: Sparkles, desc: "Purpose & preparation" },
  { name: "Love and Relationship", group: "Relationships & Home", icon: Heart, desc: "Courtship & connection" },
  { name: "Wife", group: "Relationships & Home", icon: Heart, desc: "Grace, wisdom & strength" },
  { name: "Husband", group: "Relationships & Home", icon: ShieldCheck, desc: "Leadership & devotion" },
  { name: "Family", group: "Relationships & Home", icon: Home, desc: "Building strong homes" },
  { name: "Entrepreneurship", group: "Business & Leadership", icon: TrendingUp, desc: "Startups & scaling" },
  { name: "Leadership", group: "Business & Leadership", icon: Award, desc: "Influence & stewardship" },
  { name: "Prayer", group: "Faith & Ministry", icon: Flame, desc: "Intercession & communion" },
  { name: "Devotion", group: "Faith & Ministry", icon: BookMarked, desc: "Daily spiritual growth" },
  { name: "Church", group: "Faith & Ministry", icon: Church, desc: "Community & fellowship" },
  { name: "Ministry", group: "Faith & Ministry", icon: BookOpenCheck, desc: "Service & calling" },
  { name: "Education", group: "Learning & Growth", icon: GraduationCap, desc: "Academic & reference" },
];

const BOOK_GENRES = CATEGORY_META.map((c) => c.name).filter((g) => g !== "All");

const SUBSCRIBER_STORAGE_KEY = "one_point_nine_subscriber_v1";

const DEFAULT_SUBSCRIBERS = [
  {
    id: "sub-1",
    name: "Joseph Mutale",
    email: "reader@onepointnine.zm",
    phone: "+260 975 691 943",
    paymentMethod: "Airtel Money (*778#)",
    formats: ["eBook", "Audiobook", "Hard Copy"],
    downloads: [
      { id: "DL-101", title: "Forged", format: "eBook", size: "4.2 MB", status: "Ready" },
      { id: "DL-102", title: "Forged (Audio)", format: "Audiobook", size: "186 MB", status: "Ready" },
    ],
  },
];

const INTERNATIONAL_PUBLISHING_STAGES = [
  {
    number: 1,
    name: "Acquisition & Submission",
    icon: Send,
    activities: "Author submits a book proposal, synopsis, or complete manuscript for review.",
    gate: "Book Proposal / Manuscript Received",
  },
  {
    number: 2,
    name: "Editorial Evaluation & Peer Review",
    icon: Search,
    activities: "Editors assess marketability, originality, structure, and audience fit.",
    gate: "Editorial Assessment & Acquisition Decision",
  },
  {
    number: 3,
    name: "Contract & Rights Licensing",
    icon: Scale,
    activities: "Author and publisher sign the publishing agreement defining territory, format rights, and royalties.",
    gate: "Signed Publishing Agreement",
  },
  {
    number: 4,
    name: "Developmental & Structural Editing",
    icon: PenTool,
    activities: "Big-picture refinement of narrative flow, chapter sequencing, tone, and clarity.",
    gate: "Revised Final Manuscript",
  },
  {
    number: 5,
    name: "Copyediting & Fact-Checking",
    icon: FileCheck2,
    activities: "Line-by-line editing for grammar, spelling, style consistency, and citations.",
    gate: "Clean Copyedited Manuscript",
  },
  {
    number: 6,
    name: "Cover Design, Interior Typesetting & Audio Prep",
    icon: Palette,
    activities: "Designing covers, laying out interiors, formatting ePub/PDF files, and mastering audiobooks.",
    gate: "Print PDF, eBook File & Audio Masters",
  },
  {
    number: 7,
    name: "ISBN, Metadata & Pre-Publication Compliance",
    icon: BookMarked,
    activities: "Assigning unique ISBNs per format, categories, keywords, blurbs, and barcode generation.",
    gate: "Registered ISBNs & Complete Metadata Sheet",
  },
  {
    number: 8,
    name: "Proofing & Final Sign-Off",
    icon: ClipboardCheck,
    activities: "Proofreaders and the author inspect galley proofs before production lock.",
    gate: "Author-Approved Final Proof",
  },
  {
    number: 9,
    name: "Production, Distribution & Global Release",
    icon: Globe,
    activities: "Physical books and merchandise are produced internally via ONE POINT NINE In-House Production.",
    gate: "In-House Production Complete & Live Retail Listings",
  },
  {
    number: 10,
    name: "Marketing, Sales & Royalty Reporting",
    icon: Megaphone,
    activities: "Launch campaigns, sales tracking, and scheduled royalty statements and payouts.",
    gate: "Quarterly/Monthly Royalty Statements",
  },
];

const TERMS_SECTIONS = [
  "All",
  "Author Rights & Royalties",
  "ISBN & Publishing",
  "In-House Print & Apparel",
  "Payments & Refunds",
  "Digital Content & Privacy",
];

const TERMS_CLAUSES = [
  {
    number: 1,
    category: "Digital Content & Privacy",
    title: "Acceptance of Terms & Scope",
    badge: "General",
    icon: FileSignature,
    summary: "By accessing ONE POINT NINE Publisher, you agree to these Terms & Conditions.",
    points: [
      "Covers eBooks, Audiobooks, Hard Copy books, and ONE POINT NINE In-House Production.",
      "Pricing is in Zambian Kwacha (ZMW).",
    ],
  },
  {
    number: 2,
    category: "Author Rights & Royalties",
    title: "Author Rights, Ownership & Intellectual Property",
    badge: "Author Protection",
    icon: ShieldCheck,
    summary: "Authors retain full copyright and intellectual property ownership of their original works.",
    points: [
      "Non-exclusive license for distribution and in-house printing unless otherwise agreed.",
    ],
  },
  {
    number: 3,
    category: "ISBN & Publishing",
    title: "ISBN Assignment & Editions",
    badge: "ISBN Rules",
    icon: BookMarked,
    summary: "Books may use an author-owned ISBN-13 or a provisional ONE POINT NINE ISBN.",
    points: [
      "Distinct formats may require separate ISBN identifiers.",
    ],
  },
  {
    number: 4,
    category: "Author Rights & Royalties",
    title: "Royalties & Payout Terms (ZMW)",
    badge: "70% / 60%−K75",
    icon: Wallet,
    summary: "Royalties are calculated automatically in ZMW on confirmed, paid orders only.",
    points: [
      "eBooks & Audiobooks: 70% of paid sale price.",
      "Hard Copy Books: MAX(0, 60% of paid sale price minus K75.00 print cost).",
    ],
  },
];

const PRINT_SERVICES = [
  {
    id: "flyers",
    name: "Flyers",
    icon: FileSpreadsheet,
    unitLabel: "packs",
    desc: "A5/A4 glossy or matte promotional flyers (100-pack).",
    options: ["A5 Flyers (100-pack)", "A4 Flyers (100-pack)"],
    unitPriceZmw: { "A5 Flyers (100-pack)": 180, "A4 Flyers (100-pack)": 180 },
    maxQty: 20,
  },
  {
    id: "clothes",
    name: "Clothes & Apparel",
    icon: Shirt,
    unitLabel: "pieces",
    desc: "Custom T-Shirts, Hoodies, Polo Shirts, Caps, and Tote Bags.",
    options: ["Custom T-Shirt Printing", "Hoodies & Polo Shirts", "Branded Caps & Tote Bags"],
    unitPriceZmw: {
      "Custom T-Shirt Printing": 160,
      "Hoodies & Polo Shirts": 320,
      "Branded Caps & Tote Bags": 110,
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Navy", "Indigo", "Amber Gold"],
    printSides: ["Front Only", "Front & Back (+K0)", "Left Chest + Back"],
    maxQty: 50,
  },
  {
    id: "posters",
    name: "Posters & Banners",
    icon: ImageIcon,
    unitLabel: "units",
    desc: "A2/A1 Posters and Pull-Up / Vinyl Banners.",
    options: ["A2/A1 Posters", "Pull-Up / Vinyl Banners"],
    unitPriceZmw: { "A2/A1 Posters": 85, "Pull-Up / Vinyl Banners": 650 },
    maxQty: 25,
  },
  {
    id: "business",
    name: "Business & Promo",
    icon: Sticker,
    unitLabel: "packs",
    desc: "Business Cards, Brochures, Stickers, and Bookmarks.",
    options: ["Business Cards (100-pack)", "Brochures / Stickers / Bookmarks (100-pack)"],
    unitPriceZmw: {
      "Business Cards (100-pack)": 150,
      "Brochures / Stickers / Bookmarks (100-pack)": 200,
    },
    maxQty: 20,
  },
];

const PAYMENT_METHODS = [
  { id: "airtel_money", label: "Airtel Money (+260 975 691 943)", type: "mobile" },
  { id: "mtn_momo", label: "MTN MoMo (*303#)", type: "mobile" },
  { id: "zamtel_money", label: "Zamtel Money", type: "mobile" },
  { id: "card", label: "Visa / Mastercard", type: "card" },
];

const INITIAL_JOBS = [
  {
    id: "JOB-1001",
    orderId: "ORD-1001",
    bookTitle: "Forged",
    isbn13: "978-9982-00-147-2",
    buyerName: "Joseph Mutale",
    city: "Lusaka",
    quantity: 1,
    stageIndex: 2,
    amountZmw: 295,
    paymentMethod: "Airtel Money (+260 975 691 943)",
    orderedAt: "Today, 09:40 AM",
  },
];

const PAID_ORDERS_SUMMARY = {
  ordersCount: 5,
  grossZmw: 672.0,
  printCostZmw: 75.0,
  totalRoyaltiesZmw: 373.4,
  platformNetZmw: 223.6,
};

function OnePointNinePlatform() {
  const [activeTab, setActiveTab] = useState("store");
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [printJobs, setPrintJobs] = useState(INITIAL_JOBS);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const categoriesRef = useRef(null);

  const [subscribers, setSubscribers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SUBSCRIBER_STORAGE_KEY));
      return saved?.accounts?.length ? saved.accounts : DEFAULT_SUBSCRIBERS;
    } catch {
      return DEFAULT_SUBSCRIBERS;
    }
  });
  const [activeSubscriberId, setActiveSubscriberId] = useState(() => {
    try {
    
