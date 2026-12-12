import {
  Activity, BrainCircuit, Boxes, BriefcaseBusiness, ChartNoAxesCombined, Code2,
  Database, GitBranch, Lightbulb, MessagesSquare, PanelsTopLeft, RefreshCw,
  ShieldCheck, Sparkles, Target, Workflow, type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Activity, BrainCircuit, Boxes, BriefcaseBusiness, ChartNoAxesCombined, Code2,
  Database, GitBranch, Lightbulb, MessagesSquare, PanelsTopLeft, RefreshCw,
  ShieldCheck, Sparkles, Target, Workflow,
};

export function resolveIcon(name: string): LucideIcon {
  return iconMap[name] ?? Activity;
}
