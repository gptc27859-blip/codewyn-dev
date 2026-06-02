import { TeamMember, Service, Project } from "./types";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Tandin Wangyel",
    role: "Co-Founder & Lead Solutions Architect",
    bio: "Enterprise backend specialist and architectural pioneer. Expert in relational database management, real-time distributed systems, and factory automation backends.",
    initials: "TW",
    skills: ["PostgreSQL", "Node.js", "Docker", "REST APIs", "System Architecture", "Cloud Infrastructure"],
    avatarColor: "from-amber-500 to-orange-600",
    githubUrl: "#",
    linkedinUrl: "#"
  },
  {
    name: "Tshering Tamang",
    role: "Co-Founder & Mobile & Fullstack Engineer",
    bio: "Mobile App Wizard who designs seamless customer experiences. Dedicated to crafting fluid mobile applications with offline-first capabilities and lightning-fast speed.",
    initials: "TT",
    skills: ["React Native", "TypeScript", "Tailwind CSS", "GraphQL", "State Engines", "Next.js"],
    avatarColor: "from-yellow-400 to-amber-500",
    githubUrl: "#",
    linkedinUrl: "#"
  },
  {
    name: "Shiva Kumar Biswa",
    role: "Co-Founder & POS & Frontend Specialist",
    bio: "POS and Interface specialist on a mission to build highly responsive billing structures, GST computations, and bulletproof client utilities.",
    initials: "SB",
    skills: ["React", "Electron", "Vite", "GST Integrations", "Optimistic State UI", "Data Visualization"],
    avatarColor: "from-yellow-500 to-orange-500",
    githubUrl: "#",
    linkedinUrl: "#"
  }
];

export const SERVICES: Service[] = [
  {
    id: "web-apps",
    title: "Custom Web & App Development",
    iconName: "Globe",
    description: "Modern, dynamic websites and high-performance native cross-platform mobile applications engineered to deliver pixel-perfect designs, lightning-fast rendering, and intuitive user experiences.",
    techStack: ["React", "React Native", "TypeScript", "Vite", "Tailwind CSS", "Next.js"],
    features: ["Responsive layouts targeting all screen dimensions", "Offline-first databases with automatic synchronization", "Fluid micro-animations with high-performance motion engines", "Optimal SEO rankings and lightning speed indexes"]
  },
  {
    id: "enterprise-mgmt",
    title: "Enterprise Management Systems",
    iconName: "Cpu",
    description: "Tailored software infrastructures designed to consolidate and optimize business workflows, manufacturing lines, staff allocations, and automated report generators.",
    techStack: ["Node.js", "PostgreSQL", "Docker", "Redis", "REST APIs"],
    features: ["Live sensory visualizers and conveyor batch logs", "Customizable business rules and granular access rights", "Automated PDF/Excel generation of dynamic data ledgers", "Multi-tenant workspace isolations with high security"]
  },
  {
    id: "inventory-pos",
    title: "Inventory & POS (Point of Sale)",
    iconName: "ShoppingBag",
    description: "Ultra-responsive sales counters and real-time inventory tracking software with local fallback modes, tax structures (GST-smart), and multi-warehouse supply-chain synchronization.",
    techStack: ["Electron", "SQLite", "React", "Tailwind CSS", "WebSockets"],
    features: ["Instant transaction ledger computations & GST generation", "Low latency barcode scans and instant receipt outputs", "Offline redundancy enabling active operations without internet", "Automated alerts for threshold-level inventory restocking"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "shop2bhutan",
    title: "Shop2bhutan",
    category: "Web & Apps",
    tagline: "Premier Bhutanese E-Commerce Gateway",
    description: "An offline-resilient, beautifully fluid mobile shopping application enabling local merchants to present local handicrafts, honey, tea, and textiles to customers worldwide, complete with instant checkout calculations and delivery routing.",
    client: "E-Commerce Startups",
    tech: ["React Native", "Tailwind CSS", "TypeScript", "State Engines", "Payment Integrations"],
    features: ["Bhutanese handmade product catalogs with advanced filters", "Interactive offline-capable shopping cart & price matrices", "Local currency computations and instant discount coupons"],
    mockData: {
      products: [
        { id: 1, name: "Premium Wild Bhutanese Honey", price: 750, rating: 4.9, image: "🍯", category: "Organic Foods" },
        { id: 2, name: "Handwoven Silk Kira Textile", price: 18500, rating: 5.0, image: "🧣", category: "Apparel" },
        { id: 3, name: "Organic Bhutan Herbal Cordyceps Tea", price: 950, rating: 4.8, image: "🍵", category: "Beverages" },
        { id: 4, name: "Handcrafted Wooden Dappa Bowl", price: 3200, rating: 4.7, image: "🪵", category: "Handicrafts" }
      ]
    }
  },
  {
    id: "dist-mgmt",
    title: "Distribution Management System",
    category: "Management Systems",
    tagline: "Industrial Plant and Bottling Automation",
    description: "The primary management nerve-center for modern manufacturing plants. Incorporates interactive controls to run production lines, view live throughput values, allocate driver dispatches, and calculate raw material inventories.",
    client: "Manufacturing Industries",
    tech: ["Node.js", "React", "PostgreSQL", "WebSockets", "Data Logs"],
    features: ["Live manufacturing conveyor visualizer simulation", "Material vat level monitoring and alert systems", "Optimized driver dispatch logs with automated delivery paths"],
    mockData: {
      vats: [
        { name: "Raw Material Vat A", level: 78, status: "Active" },
        { name: "Raw Material Vat B", level: 42, status: "Replenishing" },
        { name: "Refinement Compound C", level: 91, status: "Optimal" }
      ],
      throughput: [120, 140, 135, 150, 165, 155, 172],
      activeBatch: "B-2059_SILK_GRADE"
    }
  },
  {
    id: "gst-smart",
    title: "Gst-smart",
    category: "POS & Inventory",
    tagline: "Intelligent Point of Sale & Tax Ledger",
    description: "A desktop-grade point of sale app that automates retail computations. Handles real-time itemized listing, active GST calculating structures, barcode parsing simulations, and immediate invoice layouts.",
    client: "Retail Outlets & Wholesalers",
    tech: ["Electron", "React", "SQLite", "Tax Calculations", "Print Engine"],
    features: ["Adaptive CGST / SGST / IGST tax layout computations", "Offline checkout loops working independent of active web connections", "Automated daily audit spreadsheets exportable with a single tap"],
    mockData: {
      inventory: [
        { code: "975-010", name: "Druk Pure Ghee 1kg", stock: 120, unitPrice: 650 },
        { code: "975-022", name: "Bhutanese Red Rice 5kg", stock: 85, unitPrice: 420 },
        { code: "975-045", name: "Local Apple Cider 330ml", stock: 240, unitPrice: 85 },
        { code: "975-081", name: "Handmade Herbal Incense", stock: 350, unitPrice: 150 }
      ]
    }
  }
];
