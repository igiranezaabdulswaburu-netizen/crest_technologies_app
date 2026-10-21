import { BarChart3, BriefcaseBusiness, ShoppingBag, Smartphone } from "lucide-react";

export const projects = [
  {
    title: "Business Management System",
    category: "Operations platform",
    description: "A sample workspace concept for bringing day-to-day operations, tasks, and team updates together.",
    preview: "Operations overview",
    tags: ["Web app", "Workflow"],
    icon: BriefcaseBusiness,
    tone: "navy",
  },
  {
    title: "E-commerce Platform",
    category: "Digital commerce",
    description: "A sample storefront concept focused on a clear shopping experience and easier order management.",
    preview: "Store dashboard",
    tags: ["E-commerce", "Responsive"],
    icon: ShoppingBag,
    tone: "blue",
  },
  {
    title: "Mobile Service Application",
    category: "Mobile experience",
    description: "A sample mobile product concept to help customers discover, schedule, and manage services.",
    preview: "Service insights",
    tags: ["Mobile", "Customer experience"],
    icon: Smartphone,
    tone: "cyan",
  },
  {
    title: "Analytics Dashboard",
    category: "Data & insights",
    description: "A sample reporting interface concept that helps teams make sense of key business information.",
    preview: "Analytics overview",
    tags: ["Dashboard", "Data"],
    icon: BarChart3,
    tone: "violet",
  },
];
