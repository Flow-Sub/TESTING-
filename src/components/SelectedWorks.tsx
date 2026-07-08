import { useEffect, useRef, useState, type Key } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShoppingBag,
  Globe,
  Smartphone,
  Cpu,
  Zap,
  Layers,
  BarChart3,
  Shield,
  Palette,
  Database,
  Mail,
  Calendar,
  MessageSquare,
  GitBranch,
  FileText,
  CreditCard,
  Users,
  Bell,
  Filter,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Project } from "../types";

// ─── Data ────────────────────────────────────────────────────────────────────

type AppIcon = typeof Zap;

interface WorkflowStep {
  app: string;
  icon: AppIcon;
  color: string;
  label: string;
}

interface ProjectData extends Project {
  problem: string;
  solution: string;
  workflow: WorkflowStep[];
  techStack: string[];
  metrics: { label: string; value: string }[];
}

const projects: ProjectData[] = [
  {
    id: "proj-1",
    title: "Global E-commerce",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Cart abandonment at 73% with fragmented inventory across 4 warehouses and zero real-time sync between Shopify, ERP, and fulfillment centers.",
    solution: "Built an event-driven inventory mesh with webhooks, real-time stock reconciliation, and AI-powered abandon-cart recovery that reduced drop-off by 41%.",
    workflow: [
      { app: "Shopify", icon: ShoppingBag, color: "#95BF47", label: "Order Placed" },
      { app: "n8n", icon: GitBranch, color: "#FF6D5A", label: "Route & Validate" },
      { app: "PostgreSQL", icon: Database, color: "#336791", label: "Inventory Lock" },
      { app: "Stripe", icon: CreditCard, color: "#635BFF", label: "Payment Auth" },
      { app: "ShipStation", icon: Layers, color: "#1A73E8", label: "Fulfillment" },
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Stripe"],
    metrics: [
      { label: "Abandonment Reduced", value: "41%" },
      { label: "Sync Latency", value: "<200ms" },
      { label: "Revenue Lift", value: "+$2.4M" },
    ],
  },
  {
    id: "proj-2",
    title: "SaaS Platform",
    category: "SaaS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Onboarding took 12+ minutes with manual data entry. Churn at day-7 was 34% because users never reached the 'aha moment' fast enough.",
    solution: "Designed a progressive onboarding wizard with smart defaults, CSV import automation, and interactive product tour that cut time-to-value by 80%.",
    workflow: [
      { app: "Landing", icon: Globe, color: "#818CF8", label: "Signup" },
      { app: "Notion API", icon: FileText, color: "#FFFFFF", label: "Import Data" },
      { app: "Internal", icon: Cpu, color: "#10B981", label: "Setup Wizard" },
      { app: "Slack", icon: MessageSquare, color: "#E01E5A", label: "Notify Team" },
    ],
    techStack: ["React", "tRPC", "Prisma", "Tailwind", "Resend"],
    metrics: [
      { label: "Onboarding Time", value: "2.5min" },
      { label: "Day-7 Churn", value: "-62%" },
      { label: "Activation Rate", value: "89%" },
    ],
  },
  {
    id: "proj-3",
    title: "Fintech App",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1740&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Users couldn't track cross-border transfers in real-time. Support tickets spiked 300% during high-traffic windows due to status opacity.",
    solution: "Implemented WebSocket-based transaction streaming with push notifications, live FX rate widgets, and an auto-resolution support bot.",
    workflow: [
      { app: "Mobile", icon: Smartphone, color: "#F59E0B", label: "Initiate" },
      { app: "Plaid", icon: Shield, color: "#111111", label: "Bank Connect" },
      { app: "Internal", icon: Database, color: "#6366F1", label: "Process" },
      { app: "Twilio", icon: Bell, color: "#F22F46", label: "SMS Status" },
    ],
    techStack: ["React Native", "WebSocket", "Go", "MongoDB", "Plaid"],
    metrics: [
      { label: "Support Tickets", value: "-73%" },
      { label: "Transfer Speed", value: "3.2s" },
      { label: "User Trust Score", value: "4.8/5" },
    ],
  },
  {
    id: "proj-4",
    title: "Neural Automation",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Marketing team spent 28 hours/week on manual lead scoring, CRM updates, and email sequencing. Inconsistencies led to $180K in lost pipeline.",
    solution: "Built an n8n-powered orchestration layer with AI lead scoring, automated CRM hygiene, and multi-channel drip campaigns with smart delays.",
    workflow: [
      { app: "HubSpot", icon: Database, color: "#FF7A59", label: "Lead In" },
      { app: "OpenAI", icon: Zap, color: "#10A37F", label: "Score & Enrich" },
      { app: "n8n", icon: GitBranch, color: "#FF6D5A", label: "Route Logic" },
      { app: "Mailchimp", icon: Mail, color: "#FFE01B", label: "Email Sequence" },
      { app: "Calendar", icon: Calendar, color: "#4285F4", label: "Book Demo" },
      { app: "Slack", icon: MessageSquare, color: "#E01E5A", label: "Alert Sales" },
    ],
    techStack: ["n8n", "OpenAI", "HubSpot API", "Mailchimp", "PostgreSQL"],
    metrics: [
      { label: "Hours Saved/Week", value: "26h" },
      { label: "Pipeline Recovered", value: "$180K" },
      { label: "Email Open Rate", value: "47%" },
    ],
  },
  {
    id: "proj-5",
    title: "Analytics Dashboard",
    category: "SaaS",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Stakeholders relied on 5 different tools with conflicting numbers. Weekly reporting took 2 days and was always outdated by publication.",
    solution: "Unified data warehouse with automated ETL pipelines, real-time dashboards, and scheduled PDF reports with pixel-perfect branding.",
    workflow: [
      { app: "Stripe", icon: CreditCard, color: "#635BFF", label: "Revenue Data" },
      { app: "Mixpanel", icon: BarChart3, color: "#5B44BA", label: "Product Data" },
      { app: "Airtable", icon: Layers, color: "#18BFFF", label: "Ops Data" },
      { app: "Internal", icon: Cpu, color: "#10B981", label: "ETL Pipeline" },
      { app: "Dashboard", icon: Palette, color: "#F472B6", label: "Visualize" },
      { app: "Slack", icon: MessageSquare, color: "#E01E5A", label: "Weekly Report" },
    ],
    techStack: ["Python", "dbt", "BigQuery", "Next.js", "D3.js"],
    metrics: [
      { label: "Reporting Time", value: "2 days → 0" },
      { label: "Data Accuracy", value: "99.7%" },
      { label: "Stakeholders Served", value: "40+" },
    ],
  },
  {
    id: "proj-6",
    title: "Marketplace Connect",
    category: "Automation",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Seller onboarding across Amazon, Etsy, and Shopify required 3 separate flows. Product listing sync broke daily causing oversells and angry customers.",
    solution: "Built a universal product graph that normalizes listings across marketplaces with conflict resolution, auto-pricing, and centralized inventory.",
    workflow: [
      { app: "Shopify", icon: ShoppingBag, color: "#95BF47", label: "Source Store" },
      { app: "n8n", icon: GitBranch, color: "#FF6D5A", label: "Transform" },
      { app: "Amazon SP", icon: Globe, color: "#FF9900", label: "List" },
      { app: "Etsy API", icon: Palette, color: "#F1641E", label: "List" },
      { app: "Internal", icon: Database, color: "#6366F1", label: "Sync Inventory" },
    ],
    techStack: ["n8n", "GraphQL", "PostgreSQL", "Redis", "AWS Lambda"],
    metrics: [
      { label: "Sync Accuracy", value: "99.9%" },
      { label: "Oversells", value: "-98%" },
      { label: "Listings Created", value: "12K+" },
    ],
  },
  {
    id: "proj-7",
    title: "Health Tracker",
    category: "Mobile App",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    spanClass: "md:col-span-6",
    aspectClass: "aspect-[4/3] md:aspect-[3/2]",
    problem: "Users with chronic conditions had no way to correlate symptom patterns with medication schedules, diet, and sleep data across fragmented apps.",
    solution: "Developed a unified health timeline with AI pattern recognition, wearable integration, and shareable clinical reports for doctors.",
    workflow: [
      { app: "Apple Health", icon: Smartphone, color: "#FFFFFF", label: "Sync Wearable" },
      { app: "Internal", icon: Cpu, color: "#10B981", label: "AI Analysis" },
      { app: "Calendar", icon: Calendar, color: "#4285F4", label: "Medication Remind" },
      { app: "PDF", icon: FileText, color: "#EF4444", label: "Clinical Report" },
    ],
    techStack: ["React Native", "HealthKit", "TensorFlow Lite", "Firebase"],
    metrics: [
      { label: "Daily Active Users", value: "45K" },
      { label: "Pattern Detection", value: "92%" },
      { label: "Doctor Adoptions", value: "340" },
    ],
  },
];

const categories = ["All", "E-commerce", "SaaS", "Mobile App", "Automation"] as const;

const categoryIcons: Record<string, AppIcon> = {
  "E-commerce": ShoppingBag,
  SaaS: Layers,
  "Mobile App": Smartphone,
  Automation: Cpu,
};

// ─── Workflow Pipeline Component ─────────────────────────────────────────────

function WorkflowPipeline({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <div key={i} className="flex items-center gap-1 flex-shrink-0">
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] transition-colors"
              title={step.app}
            >
              <Icon className="w-3 h-3 flex-shrink-0" style={{ color: step.color }} />
              <span className="text-[9px] text-white/50 font-medium whitespace-nowrap hidden sm:inline">
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-shrink-0 w-4 h-[1px] bg-gradient-to-r from-white/20 to-white/5 relative">
                <motion.div
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-indigo-400"
                  animate={{ left: ["0%", "100%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.3 }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Project Card Component ─────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
  onClick,
  key,
}: {
  key?: Key;
  project: ProjectData;
  index: number;
  onClick: () => void;
}) {
  const Icon = categoryIcons[project.category] || Globe;

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0e10] cursor-pointer transition-colors duration-300 hover:border-indigo-500/30 hover:shadow-[0_0_40px_-15px_rgba(99,102,241,0.15)] ${project.spanClass} ${project.aspectClass}`}
    >
      {/* Image Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent opacity-90" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
        {/* Top Row */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/[0.08]">
            <Icon className="w-3 h-3 text-indigo-400" />
            <span className="text-[9px] text-white/60 uppercase tracking-[0.2em] font-bold">
              {project.category}
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-xl">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Bottom Content */}
        <div className="space-y-3">
          {/* Problem / Solution */}
          <div className="space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-3 h-3 text-amber-400/70 mt-0.5 flex-shrink-0" />
              <p className="text-[10px] text-white/40 leading-relaxed line-clamp-2">
                {project.problem}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3 h-3 text-emerald-400/70 mt-0.5 flex-shrink-0" />
              <p className="text-[10px] text-white/50 leading-relaxed line-clamp-2">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Workflow Pipeline */}
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
            <WorkflowPipeline steps={project.workflow} />
          </div>

          {/* Title Row */}
          <div>
            <h3 className="text-2xl md:text-3xl font-light text-white mb-1.5 group-hover:text-indigo-300 transition-colors duration-300">
              {project.title}
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 overflow-hidden h-5">
                <span className="text-[10px] text-white/30 uppercase tracking-widest">View Case Study</span>
                <div className="h-[1px] w-0 bg-indigo-400/60 group-hover:w-10 transition-all duration-500" />
              </div>
              {/* Metrics pills */}
              <div className="hidden md:flex items-center gap-1.5 ml-auto">
                {project.metrics.slice(0, 2).map((m, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[8px] text-white/40 font-medium"
                  >
                    {m.label}: <span className="text-indigo-300/80">{m.value}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────

type SelectedWorksProps = {
  onProjectClick: (project: Project) => void;
};

export default function SelectedWorks({ onProjectClick }: SelectedWorksProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const categoryCounts = categories.reduce(
    (acc, cat) => {
      acc[cat] = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <section className="relative py-32 md:py-40 overflow-hidden bg-[#0a0a0b]">
      {/* Purple Corner Gradients */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/4" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-fuchsia-600/20 rounded-full blur-[150px] pointer-events-none translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-[1340px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[1px] bg-indigo-500/50" />
              <span className="text-[10px] text-indigo-400 uppercase tracking-[0.4em] font-bold">
                Portfolio
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-white mb-5">
              Selected <span className="italic text-indigo-400">Works</span>
            </h2>
            <p className="text-white/35 max-w-lg text-base md:text-lg leading-relaxed">
              Real problems solved with automation-first thinking. Each project includes the workflow that powers it.
            </p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2.5 px-7 py-3.5 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all duration-300 self-start lg:self-auto"
          >
            <Filter className="w-3.5 h-3.5" />
            Explore all
          </motion.button>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 mb-10 md:mb-14 overflow-x-auto pb-2 scrollbar-none"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const CatIcon = cat === "All" ? Layers : categoryIcons[cat] || Globe;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-300 shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]"
                    : "bg-white/[0.02] border-white/[0.08] text-white/40 hover:text-white/70 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <CatIcon className="w-3 h-3" />
                {cat}
                <span
                  className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[8px] font-medium ${
                    isActive ? "bg-indigo-500/20 text-indigo-300" : "bg-white/[0.05] text-white/30"
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => onProjectClick(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <Cpu className="w-10 h-10 text-white/10 mx-auto mb-4" />
            <p className="text-white/20 text-sm">No projects in this category yet.</p>
          </motion.div>
        )}

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {[
            { label: "Projects Delivered", value: "40+", icon: Layers },
            { label: "Automation Workflows", value: "120+", icon: GitBranch },
            { label: "Revenue Generated", value: "$8.2M", icon: BarChart3 },
            { label: "Client Retention", value: "96%", icon: Users },
          ].map((stat, i) => {
            const SIcon = stat.icon;
            return (
              <div
                key={i}
                className="bg-[#0e0e10] p-6 md:p-8 flex flex-col items-center text-center gap-3 hover:bg-[#121215] transition-colors"
              >
                <SIcon className="w-4 h-4 text-indigo-400/50" />
                <span className="text-2xl md:text-3xl font-light text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-medium">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}