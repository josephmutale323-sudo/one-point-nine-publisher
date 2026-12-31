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

const WHATSAPP_BUSINESS_NUMBER = "260975691943";

function buildWhatsAppProofUrl(order) {
  const lines = [
    "Hello ONE POINT NINE Publisher, I have made payment for my order:",
    `Order ID: ${order.orderId}`,
    `Book: ${order.title} (${order.format}, K${order.price})`,
    `Payment Ref: ${order.reference}`,
    order.buyerName ? `Buyer: ${order.buyerName}` : null,
    "I am attaching my payment screenshot here to receive my book.",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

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

const FORGED_COVER_URL = "/IMG-20261229-WA2864.jpg";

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
    coverUrl: FORGED_COVER_URL,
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
  {
    id: "BK-004",
    title: "FORGED (I)",
    author: "Joseph Mutale",
    genre: "Personal Growth",
    isbn13: "978-9982-00-147-2",
    isbnType: "ONE POINT NINE ISBN",
    ebookPriceZmw: 147,
    hardcopyPriceZmw: 295,
    audiobookPriceZmw: 120,
    audioDuration: "1h 15m",
    narrator: "Joseph Mutale",
    pages: 26,
    coverUrl: FORGED_COVER_URL,
    description:
      "First Edition (2026) guide to renewing the mind, breaking generational patterns, dismantling strongholds, and bridging hard work with wisdom.",
    coverColor: "from-amber-950 via-slate-900 to-slate-950",
    accentText: "text-amber-400",
    emblem: "FORGED • I",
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
    desc: "A5/A4 glossy or matte promotional flyers (100-pack) with same-day turnaround.",
    options: ["A5 Flyers (100-pack)", "A4 Flyers (100-pack)"],
    unitPriceZmw: { "A5 Flyers (100-pack)": 180, "A4 Flyers (100-pack)": 180 },
    maxQty: 20,
    samples: [
      {
        src: "/1000012369.jpg",
        alt: "ONE POINT NINE flyers printing press and stacked A5/A4 promos",
        caption: "Same-Day Flyers",
      },
    ],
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
    samples: [
      {
        src: "/1000012370.jpg",
        alt: "ONE POINT NINE white, navy, and black custom printed T-shirts and heat press",
        caption: "Tees & Heat Press",
      },
    ],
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
    samples: [
      {
        src: "/1000012371.jpg",
        alt: "ONE POINT NINE large-format banner printer and vinyl rolls",
        caption: "Vinyl & Pull-Up Banners",
      },
    ],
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
    samples: [
      {
        src: "/1000012369.jpg",
        alt: "ONE POINT NINE business cards, brochures, and CMYK color swatches",
        caption: "Cards & CMYK Promo",
      },
    ],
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

function BookProductCard({ book, onCompareFormats, onBuyNow }) {
  return (
    <article className="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full">
      <div className="p-4 pb-0 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
          {book.emblem}
        </span>
        <span className="text-[11px] text-slate-500">{book.genre}</span>
      </div>

      <div className="p-4">
        <div
          className={`w-full h-52 rounded-xl overflow-hidden flex items-center justify-center bg-gradient-to-br ${book.coverColor} border border-slate-200`}
        >
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-4">
              <span
                className={`text-[10px] font-bold tracking-widest uppercase ${book.accentText}`}
              >
                {book.emblem}
              </span>
              <h4 className="text-lg font-extrabold text-white mt-1">
                {book.title}
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">{book.author}</p>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 leading-snug">
            {book.title}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">by {book.author}</p>
          <p className="text-[11px] text-slate-400 mt-1">
            ISBN {book.isbn13} &bull; {book.pages} pages
          </p>

          <div className="flex flex-wrap gap-1.5 mt-2.5">
            <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
              eBook K{book.ebookPriceZmw}
            </span>
            <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
              Audio K{book.audiobookPriceZmw}
            </span>
            <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
              Print K{book.hardcopyPriceZmw}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-slate-900">
              K{book.ebookPriceZmw}
            </span>
            <span className="text-xs font-semibold text-emerald-700">
              ✓ Available in Lusaka
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={() => onCompareFormats?.(book)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold py-2 rounded-xl border border-slate-200 transition"
            >
              Compare Formats
            </button>
            <button
              type="button"
              onClick={() => onBuyNow?.(book, "ebook")}
              className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-bold py-2.5 rounded-xl transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function MultiFormatPurchaseCard({ book, onBuyNow }) {
  const [selectedFormat, setSelectedFormat] = useState("hardcopy");

  useEffect(() => {
    setSelectedFormat("hardcopy");
  }, [book?.id]);

  if (!book) return null;

  const formats = [
    {
      id: "ebook",
      label: "eBook",
      price: book.ebookPriceZmw,
      meta: `${book.pages} pages · Digital`,
    },
    {
      id: "audiobook",
      label: "Audiobook",
      price: book.audiobookPriceZmw,
      meta: `${book.audioDuration} · ${book.narrator}`,
    },
    {
      id: "hardcopy",
      label: "Hard Copy",
      price: book.hardcopyPriceZmw,
      meta: "In-House Print · Lusaka",
    },
  ];

  const active = formats.find((f) => f.id === selectedFormat) || formats[0];
  const whatsappUrl = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
    `Hello ONE POINT NINE Publisher, I want to order "${book.title}" (${active.label} - K${active.price}).`
  )}`;

  return (
    <div className="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm p-5 w-full">
      <span className="inline-block bg-orange-500 text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md">
        ★ {book.genre}
      </span>

      <h2 className="text-2xl font-extrabold text-slate-900 mt-3">
        {book.title}
      </h2>
      <p className="text-sm text-slate-600 mt-0.5">
        By {book.author} &bull; {book.isbnType} ({book.isbn13})
      </p>
      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
        {book.description}
      </p>

      <div className="grid grid-cols-3 gap-2.5 mt-4">
        {formats.map((fmt) => {
          const isSelected = fmt.id === selectedFormat;
          return (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setSelectedFormat(fmt.id)}
              className={`relative text-center rounded-xl p-3 border-2 transition ${
                isSelected
                  ? "border-slate-900 bg-amber-50/50 ring-1 ring-amber-400"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              {isSelected && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                  ✓ Selected
                </span>
              )}
              <p className="text-xs font-semibold text-slate-700 mt-1">
                {fmt.label}
              </p>
              <p className="text-lg font-extrabold text-slate-900 mt-1">
                K{fmt.price}
              </p>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                {fmt.meta}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-3 rounded-xl transition"
        >
          Order via WhatsApp (+260 975 691 943)
        </a>
        <button
          type="button"
          onClick={() => onBuyNow?.(book, selectedFormat)}
          className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 text-sm font-bold py-3 rounded-xl transition"
        >
          Checkout ({active.label} — K{active.price})
        </button>
      </div>
    </div>
  );
}

function CategoryShowcaseCard({ onSelectGenre, onOpenPrint }) {
  const tiles = [
    {
      id: "Personal Growth",
      label: "Personal Growth",
      icon: "📈",
      onClick: () => onSelectGenre?.("Personal Growth"),
    },
    {
      id: "Fiction",
      label: "Fiction",
      icon: "📚",
      onClick: () => onSelectGenre?.("Fiction"),
    },
    {
      id: "Business",
      label: "Business",
      icon: "💼",
      onClick: () => onSelectGenre?.("Business"),
    },
    {
      id: "Print",
      label: "In-House Printing",
      icon: "🖨️",
      onClick: () => onOpenPrint?.(),
    },
  ];

  return (
    <div className="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-sm p-5 w-full">
      <h3 className="text-lg font-extrabold text-slate-900 mb-4">
        Explore Categories
      </h3>

      <div className="grid grid-cols-2 gap-3">
        {tiles.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="bg-slate-50 hover:bg-slate-100 rounded-xl p-4 flex flex-col items-center justify-center text-center transition border border-slate-100"
          >
            <span className="text-3xl mb-2" aria-hidden="true">
              {item.icon}
            </span>
            <span className="text-xs font-semibold text-slate-800">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onSelectGenre?.("All")}
        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800 mt-4"
      >
        See all categories ›
      </button>
    </div>
  );
}

function OnePointNinePlatform() {
  const [activeTab, setActiveTab] = useState("store");
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [featuredBook, setFeaturedBook] = useState(INITIAL_BOOKS[0]);
  const [printJobs, setPrintJobs] = useState(INITIAL_JOBS);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [previewSample, setPreviewSample] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});
  const formatCardRef = useRef(null);

  const markImageBroken = (src) => {
    setBrokenImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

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
      const saved = JSON.parse(localStorage.getItem(SUBSCRIBER_STORAGE_KEY));
      return saved?.activeId || DEFAULT_SUBSCRIBERS[0].id;
    } catch {
      return DEFAULT_SUBSCRIBERS[0].id;
    }
  });

  const activeSubscriber = useMemo(
    () =>
      subscribers.find((s) => s.id === activeSubscriberId) ||
      subscribers[0] ||
      DEFAULT_SUBSCRIBERS[0],
    [subscribers, activeSubscriberId]
  );

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesGenre =
        selectedGenre === "All" || book.genre === selectedGenre;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn13.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [books, searchQuery, selectedGenre]);

  const [checkoutBook, setCheckoutBook] = useState(null);
  const [checkoutFormat, setCheckoutFormat] = useState("ebook");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);
  const [txReference, setTxReference] = useState("");
  const [orderNotice, setOrderNotice] = useState("");
  const [lastOrder, setLastOrder] = useState(null);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  const openCheckoutForBook = (book, format = "ebook") => {
    setFeaturedBook(book);
    setCheckoutBook(book);
    setCheckoutFormat(format);
    setPaymentMethod("airtel_money");
    setTxReference("");
  };

  const handleCompareFormats = (book) => {
    setFeaturedBook(book);
    formatCardRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleConfirmOrder = (e) => {
    e.preventDefault();
    if (!checkoutBook) return;
    if (paymentMethod === "airtel_money" && !txReference.trim()) {
      setOrderNotice(
        "Enter your Airtel Money transaction ID after sending to +260 975 691 943 (Joseph Mutale)."
      );
      setLastOrder(null);
      return;
    }

    const price =
      checkoutFormat === "hardcopy"
        ? checkoutBook.hardcopyPriceZmw
        : checkoutFormat === "audiobook"
        ? checkoutBook.audiobookPriceZmw
        : checkoutBook.ebookPriceZmw;

    const orderId = `OPN-${Date.now().toString().slice(-6)}`;
    const refText = txReference.trim() || "Attached in screenshot";

    setLastOrder({
      orderId,
      title: checkoutBook.title,
      format: checkoutFormat,
      price,
      reference: refText,
      buyerName: activeSubscriber?.name || "",
    });
    setCopiedOrderId(false);

    setOrderNotice(
      `Order ${orderId} submitted for "${checkoutBook.title}" (${checkoutFormat}, K${price}). Pending manual verification for +260 975 691 943 (Joseph Mutale).`
    );
    setTxReference("");
    setCheckoutBook(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 font-black flex items-center justify-center text-sm">
              1.9
            </div>
            <div>
              <h1 className="font-extrabold tracking-tight text-amber-400 leading-tight">
                ONE POINT NINE
              </h1>
              <p className="text-[11px] text-slate-400 leading-tight">
                Publishing &bull; Print &bull; Zambia
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
                "Hello ONE POINT NINE Publisher, I need help with an order or book."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Send className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-300 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Install App
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:border-amber-400/50 transition"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="max-w-6xl mx-auto px-4 pb-3">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2 shadow-xl">
              {[
                { id: "store", label: "Bookstore" },
                { id: "print", label: "Print & Apparel" },
                { id: "process", label: "10-Stage Publishing" },
                { id: "terms", label: "Terms & Conditions" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    activeTab === item.id
                      ? "bg-amber-400 text-slate-950"
                      : "text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 px-3">
                Airtel Money &amp; WhatsApp:{" "}
                <span className="text-amber-300 font-semibold">
                  +260 975 691 943
                </span>{" "}
                (Joseph Mutale)
              </div>
            </div>
          </div>
        )}

        <nav className="max-w-6xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          {[
            { id: "store", label: "Bookstore" },
            { id: "print", label: "Print & Apparel" },
            { id: "process", label: "10-Stage Publishing" },
            { id: "terms", label: "Terms" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? "bg-amber-400 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {orderNotice && (
          <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{orderNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOrderNotice("");
                  setLastOrder(null);
                  setCopiedOrderId(false);
                }}
                className="text-emerald-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {lastOrder && (
              <div className="flex flex-wrap gap-2 pl-7">
                <a
                  href={buildWhatsAppProofUrl(lastOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send the screenshot / proof of payment on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(lastOrder.orderId);
                    setCopiedOrderId(true);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 border border-emerald-500/40 text-emerald-200 hover:bg-slate-800 text-xs font-semibold transition"
                >
                  {copiedOrderId
                    ? `Copied ${lastOrder.orderId}`
                    : `Copy Order ID (${lastOrder.orderId})`}
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "store" && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, author, or ISBN..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-400"
              >
                <option value="All">All Genres</option>
                {BOOK_GENRES.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <div
              ref={formatCardRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start"
            >
              <div className="lg:col-span-2">
                <MultiFormatPurchaseCard
                  book={featuredBook}
                  onBuyNow={openCheckoutForBook}
                />
              </div>
              <CategoryShowcaseCard
                onSelectGenre={(genre) => setSelectedGenre(genre)}
                onOpenPrint={() => setActiveTab("print")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredBooks.map((book) => (
                <BookProductCard
                  key={book.id}
                  book={book}
                  onCompareFormats={handleCompareFormats}
                  onBuyNow={openCheckoutForBook}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === "print" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRINT_SERVICES.map((service) => {
              const Icon = service.icon;
              const quoteUrl = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
                `Hello ONE POINT NINE Publisher, I want a quote for ${service.name} in Lusaka.`
              )}`;
              return (
                <div
                  key={service.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-amber-400 font-bold">
                    <Icon className="w-5 h-5" />
                    <h3>{service.name}</h3>
                  </div>

                  {service.samples?.map((sample) => {
                    const isBroken = Boolean(brokenImages[sample.src]);
                    return (
                      <button
                        key={`${service.id}-${sample.src}`}
                        type="button"
                        onClick={() =>
                          setPreviewSample({ ...sample, serviceName: service.name })
                        }
                        className="w-full text-left rounded-xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-amber-400/60 transition"
                      >
                        {!isBroken ? (
                          <img
                            src={sample.src}
                            alt={sample.alt}
                            loading="lazy"
                            onError={() => markImageBroken(sample.src)}
                            className="w-full h-44 object-cover object-center"
                          />
                        ) : (
                          <div className="w-full h-44 flex flex-col items-center justify-center gap-1 px-4 text-center text-xs text-slate-400 bg-slate-950">
                            <ImageIcon className="w-6 h-6 text-amber-400/70" />
                            <span className="font-semibold text-amber-300">
                              {sample.caption}
                            </span>
                            <span>Sample photo pending upload to public/</span>
                          </div>
                        )}
                        <div className="px-3 py-2 flex items-center justify-between text-[11px] text-slate-300">
                          <span>{sample.caption}</span>
                          <span className="text-amber-300 font-semibold">
                            Tap to zoom
                          </span>
                        </div>
                      </button>
                    );
                  })}

                  <p className="text-sm text-slate-300">{service.desc}</p>
                  <ul className="text-xs text-slate-400 space-y-1 pt-1">
                    {service.options.map((opt) => (
                      <li key={opt}>
                        {opt} —{" "}
                        <span className="text-amber-300 font-semibold">
                          K{service.unitPriceZmw[opt]}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition"
                  >
                    Request {service.name} Quote on WhatsApp
                  </a>
                </div>
              );
            })}
          </section>
        )}

        {activeTab === "process" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {INTERNATIONAL_PUBLISHING_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.number}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>
                      {stage.number}. {stage.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{stage.activities}</p>
                  <p className="text-[11px] text-slate-500">
                    Gate: {stage.gate}
                  </p>
                </div>
              );
            })}
          </section>
        )}

        {activeTab === "terms" && (
          <section className="space-y-3">
            {TERMS_CLAUSES.map((clause) => {
              const Icon = clause.icon;
              return (
                <div
                  key={clause.number}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>
                        {clause.number}. {clause.title}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-amber-300">
                      {clause.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{clause.summary}</p>
                  <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                    {clause.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </section>
        )}
      </main>

      {previewSample && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewSample(null)}
        >
          <div
            className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <span className="text-sm font-bold text-amber-400">
                {previewSample.serviceName} — {previewSample.caption}
              </span>
              <button
                type="button"
                onClick={() => setPreviewSample(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {!brokenImages[previewSample.src] ? (
              <img
                src={previewSample.src}
                alt={previewSample.alt}
                onError={() => markImageBroken(previewSample.src)}
                className="w-full max-h-[75vh] object-contain bg-slate-950"
              />
            ) : (
              <div className="p-10 text-center space-y-2 bg-slate-950">
                <ImageIcon className="w-8 h-8 text-amber-400/70 mx-auto" />
                <p className="text-sm font-semibold text-amber-300">
                  {previewSample.caption}
                </p>
                <p className="text-xs text-slate-400">
                  Upload {previewSample.src} to the public/ folder on main to view this sample.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {checkoutBook && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-amber-400/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Checkout: {checkoutBook.title}
                </h2>
                <p className="text-xs text-slate-400">
                  Signed in as {activeSubscriber?.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutBook(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmOrder} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Format
                </label>
                <select
                  value={checkoutFormat}
                  onChange={(e) => setCheckoutFormat(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                >
                  <option value="ebook">
                    eBook — K{checkoutBook.ebookPriceZmw}
                  </option>
                  <option value="audiobook">
                    Audiobook — K{checkoutBook.audiobookPriceZmw}
                  </option>
                  <option value="hardcopy">
                    Hard Copy — K{checkoutBook.hardcopyPriceZmw}
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm.id} value={pm.id}>
                      {pm.label}
                    </option>
                  ))}
                </select>
              </div>

              {paymentMethod === "airtel_money" && (
                <div className="bg-amber-400/10 border border-amber-400/40 rounded-xl p-3 space-y-2">
                  <p className="text-xs text-amber-200 leading-relaxed">
                    Send payment via <strong>Airtel Money</strong> to{" "}
                    <strong>+260 975 691 943</strong> (
                    <strong>Joseph Mutale</strong>), then enter your
                    transaction ID below for manual verification.
                  </p>
                  <input
                    type="text"
                    value={txReference}
                    onChange={(e) => setTxReference(e.target.value)}
                    placeholder="e.g. MP241228.1234.A12345"
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-amber-400/40 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                  <a
                    href={`https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
                      `Hello ONE POINT NINE Publisher, I am sending proof of payment for ${checkoutBook.title} (${checkoutFormat}) via Airtel Money to +260 975 691 943.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 underline hover:text-emerald-200"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send the screenshot / proof of payment on WhatsApp
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"
              >
                Submit Order for Verification
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <OnePointNinePlatform />
    </AppErrorBoundary>
  );
}
