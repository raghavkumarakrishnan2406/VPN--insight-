import {
  Building2,
  Cable,
  ChartNoAxesCombined,
  CheckCircle2,
  CloudCog,
  Gamepad2,
  GraduationCap,
  Handshake,
  Laptop,
  LockKeyhole,
  MonitorSmartphone,
  Network,
  RadioTower,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type VpnType = {
  name: string;
  short: string;
  icon: LucideIcon;
  useCase: string;
  benefits: string[];
  drawbacks: string[];
  flow: string[];
};

export type Protocol = {
  name: string;
  security: string;
  speed: string;
  stability: string;
  bestFor: string;
  caution: string;
};

export type DashboardRow = {
  label: string;
  security: string;
  speed: string;
  cost: string;
  scalability: string;
  complexity: string;
  idealUsers: string;
};

export type RecommendationNeed =
  | "remote-work"
  | "branch-connectivity"
  | "partner-access"
  | "secure-browsing"
  | "gaming"
  | "streaming";

export const vpnTypes: VpnType[] = [
  {
    name: "Remote Access VPN",
    short: "Secure individual access from anywhere.",
    icon: Laptop,
    useCase:
      "Best for employees, students, or administrators connecting to a private network from home, travel, or public Wi-Fi.",
    benefits: ["Flexible access", "Strong user authentication", "Ideal for hybrid work"],
    drawbacks: ["Endpoint security matters", "Performance depends on user internet", "Needs identity controls"],
    flow: ["User device", "Encrypted tunnel", "VPN gateway", "Private apps"],
  },
  {
    name: "Site-to-Site VPN",
    short: "Connect entire networks across locations.",
    icon: Network,
    useCase:
      "Best for branch offices, campuses, and organizations that need private connectivity between fixed networks.",
    benefits: ["Always-on connectivity", "Transparent to users", "Scales across offices"],
    drawbacks: ["Router/firewall setup required", "Harder troubleshooting", "Needs careful routing design"],
    flow: ["Branch LAN", "Edge firewall", "Encrypted WAN", "Headquarters LAN"],
  },
  {
    name: "Intranet VPN",
    short: "Unify internal departments safely.",
    icon: Building2,
    useCase:
      "Best for internal teams that need controlled access to shared corporate, college, or research resources.",
    benefits: ["Centralized policy", "Private internal sharing", "Reduces exposure"],
    drawbacks: ["Requires access segmentation", "Can spread risk if flat", "Policy maintenance is ongoing"],
    flow: ["Department A", "Internal tunnel", "Core network", "Department B"],
  },
  {
    name: "Extranet VPN",
    short: "Share selected access with partners.",
    icon: Handshake,
    useCase:
      "Best for vendors, suppliers, consultants, and partner organizations that need limited private access.",
    benefits: ["Controlled collaboration", "Least-privilege access", "Auditable partner routes"],
    drawbacks: ["Trust boundaries are sensitive", "Needs strict permissions", "Third-party risk remains"],
    flow: ["Partner network", "Access policy", "Extranet tunnel", "Shared resource"],
  },
];

export const protocols: Protocol[] = [
  {
    name: "OpenVPN",
    security: "Very high",
    speed: "Medium-high",
    stability: "Excellent",
    bestFor: "Cross-platform secure browsing, enterprise remote access, and learning labs.",
    caution: "Configuration can feel heavier than newer options.",
  },
  {
    name: "WireGuard",
    security: "High",
    speed: "Very high",
    stability: "Excellent",
    bestFor: "Fast modern VPNs, streaming, gaming, and mobile-first remote access.",
    caution: "Privacy design depends on provider implementation.",
  },
  {
    name: "IKEv2/IPsec",
    security: "High",
    speed: "High",
    stability: "Excellent on mobile",
    bestFor: "Phones, tablets, and users switching between Wi-Fi and cellular networks.",
    caution: "Firewall traversal can vary by network.",
  },
  {
    name: "L2TP/IPsec",
    security: "Moderate-high",
    speed: "Medium",
    stability: "Good",
    bestFor: "Legacy compatibility where native OS support matters.",
    caution: "Double encapsulation can reduce performance.",
  },
  {
    name: "SSTP",
    security: "High",
    speed: "Medium",
    stability: "Good on Windows",
    bestFor: "Windows-heavy environments and networks that only allow HTTPS-like traffic.",
    caution: "Less open and less universal than OpenVPN or WireGuard.",
  },
  {
    name: "PPTP",
    security: "Low",
    speed: "High",
    stability: "Legacy",
    bestFor: "Historical comparison and understanding why old VPN choices are risky.",
    caution: "Avoid for modern security-sensitive deployments.",
  },
];

export const dashboardRows: DashboardRow[] = [
  {
    label: "Remote Access",
    security: "High with MFA",
    speed: "User-dependent",
    cost: "Low to medium",
    scalability: "High",
    complexity: "Medium",
    idealUsers: "Remote employees, students, administrators",
  },
  {
    label: "Site-to-Site",
    security: "High",
    speed: "High with good links",
    cost: "Medium",
    scalability: "High",
    complexity: "High",
    idealUsers: "Branches, campuses, banks, multi-office firms",
  },
  {
    label: "Intranet",
    security: "High when segmented",
    speed: "High",
    cost: "Medium",
    scalability: "Medium-high",
    complexity: "Medium",
    idealUsers: "Internal departments and private resource teams",
  },
  {
    label: "Extranet",
    security: "High with limited access",
    speed: "Variable",
    cost: "Medium",
    scalability: "Medium",
    complexity: "High",
    idealUsers: "Suppliers, vendors, partner organizations",
  },
];

export const recommendationOptions: Record<
  RecommendationNeed,
  {
    label: string;
    icon: LucideIcon;
    type: string;
    protocol: string;
    reason: string;
    priorities: string[];
  }
> = {
  "remote-work": {
    label: "Remote work",
    icon: MonitorSmartphone,
    type: "Remote Access VPN",
    protocol: "WireGuard or OpenVPN",
    reason:
      "Remote workers need secure individual access, simple authentication, and dependable performance across home and public networks.",
    priorities: ["MFA", "Endpoint protection", "Split tunneling policy"],
  },
  "branch-connectivity": {
    label: "Branch connectivity",
    icon: RadioTower,
    type: "Site-to-Site VPN",
    protocol: "IKEv2/IPsec",
    reason:
      "Branches need persistent network-to-network tunnels with stable routing between firewalls or edge gateways.",
    priorities: ["Redundant links", "Route planning", "Firewall rules"],
  },
  "partner-access": {
    label: "Partner access",
    icon: Users,
    type: "Extranet VPN",
    protocol: "OpenVPN",
    reason:
      "External collaborators should only reach approved resources through audited, identity-aware access paths.",
    priorities: ["Least privilege", "Logging", "Time-bound access"],
  },
  "secure-browsing": {
    label: "Secure browsing",
    icon: ShieldCheck,
    type: "Remote Access VPN",
    protocol: "OpenVPN",
    reason:
      "Secure browsing benefits from mature encryption, broad platform support, and predictable behavior on untrusted Wi-Fi.",
    priorities: ["DNS protection", "Kill switch", "No legacy PPTP"],
  },
  gaming: {
    label: "Gaming",
    icon: Gamepad2,
    type: "Remote Access VPN",
    protocol: "WireGuard",
    reason:
      "Gaming is latency-sensitive, so the fastest modern protocol is usually the most practical choice.",
    priorities: ["Low latency", "Nearby server", "Minimal routing hops"],
  },
  streaming: {
    label: "Streaming",
    icon: Zap,
    type: "Remote Access VPN",
    protocol: "WireGuard or IKEv2/IPsec",
    reason:
      "Streaming needs consistent throughput and quick reconnection when the network changes.",
    priorities: ["High bandwidth", "Stable servers", "Device compatibility"],
  },
};

export const outcomes = [
  {
    icon: GraduationCap,
    title: "Better understanding",
    copy: "Translate VPN terminology into practical network decisions with visual explanations.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Easier decision-making",
    copy: "Compare security, speed, cost, complexity, and ideal users without jumping between sources.",
  },
  {
    icon: LockKeyhole,
    title: "Security awareness",
    copy: "See why protocol age, encryption strength, authentication, and access scope all matter.",
  },
  {
    icon: CheckCircle2,
    title: "Practical selection",
    copy: "Move from use case to recommended VPN type and protocol before deployment mistakes happen.",
  },
];

export const stats = [
  "4 VPN Types Covered",
  "6 Protocols Compared",
  "100% Educational",
  "Interactive Decision Support",
];

export const caseStudies = [
  {
    title: "Remote employee",
    context: "A developer works from public Wi-Fi and needs private access to internal tools.",
    result: "Remote Access VPN with WireGuard and MFA keeps access fast while protecting credentials.",
  },
  {
    title: "University network",
    context: "Departments need to share research systems without exposing them to the public internet.",
    result: "Intranet VPN with segmentation protects internal services and simplifies access policy.",
  },
  {
    title: "Bank branch",
    context: "A branch office must connect securely to headquarters for transaction systems.",
    result: "Site-to-Site VPN using IKEv2/IPsec provides stable encrypted office-to-office routing.",
  },
  {
    title: "Supplier collaboration",
    context: "A supplier needs limited access to order and inventory dashboards.",
    result: "Extranet VPN limits partner access to approved systems with logs and expiration rules.",
  },
];

export const testimonials = [
  {
    quote:
      "VPN Insight made my networking presentation much easier to explain. The simulator turns abstract tunnels into something classmates can actually follow.",
    name: "Aarav Mehta",
    role: "Computer Networks student",
  },
  {
    quote:
      "The protocol comparison is the part I wish every beginner saw first. It clearly shows why speed alone is not the whole decision.",
    name: "Nisha Rao",
    role: "Cybersecurity trainee",
  },
  {
    quote:
      "For a project demo, the recommendation flow feels practical. It connects real scenarios to deployment choices without oversimplifying the risk.",
    name: "Daniel Brooks",
    role: "IT support analyst",
  },
];

export const faqs = [
  {
    question: "Which VPN type is best for remote employees?",
    answer:
      "Remote Access VPN is usually the right fit because it connects an individual device to a private network through an encrypted tunnel.",
  },
  {
    question: "Is WireGuard better than OpenVPN?",
    answer:
      "WireGuard is typically faster and simpler, while OpenVPN is highly mature and configurable. The better option depends on device support, compliance, and deployment needs.",
  },
  {
    question: "Should PPTP still be used?",
    answer:
      "PPTP is useful to study historically, but it should be avoided for modern security-sensitive use because its protection is weak by current standards.",
  },
  {
    question: "What is the difference between intranet and extranet VPNs?",
    answer:
      "An Intranet VPN connects internal users or departments, while an Extranet VPN gives controlled access to external partners, vendors, or suppliers.",
  },
  {
    question: "Can one organization use multiple VPN types?",
    answer:
      "Yes. A company may use Remote Access VPN for employees, Site-to-Site VPN for branches, and Extranet VPN for partner access.",
  },
];

export const processSteps = [
  { title: "Explore VPN Types", copy: "Understand where each VPN architecture fits." },
  { title: "Compare Protocols", copy: "Evaluate security, speed, stability, and cautions." },
  { title: "Simulate Network Flow", copy: "Watch simplified traffic paths for each VPN model." },
  { title: "Get Recommendation", copy: "Match a real need to a practical VPN choice." },
];

export const solutionCards = [
  {
    icon: Cable,
    title: "Visual comparison",
    copy: "Side-by-side dashboards reduce protocol confusion and make tradeoffs easier to defend.",
  },
  {
    icon: CloudCog,
    title: "Network simulation",
    copy: "Interactive flows show how users, gateways, offices, partners, and private resources connect.",
  },
  {
    icon: ShieldCheck,
    title: "Smart guidance",
    copy: "A scenario-based recommendation engine turns user needs into VPN type and protocol suggestions.",
  },
];
