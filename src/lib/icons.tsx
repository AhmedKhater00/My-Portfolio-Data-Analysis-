import { Activity, BrainCircuit, Boxes, BriefcaseBusiness, ChartNoAxesCombined, Code2, Database, GitBranch, Lightbulb, MessagesSquare, PanelsTopLeft, RefreshCw, ShieldCheck, Sparkles, Target, Workflow, type LucideIcon } from "lucide-react";
import { FaDatabase } from "react-icons/fa6";
import { SiApacheairflow, SiDocker, SiGit, SiGithub, SiJupyter, SiPython } from "react-icons/si";
import type { IconType } from "react-icons";

export const iconMap: Record<string, LucideIcon> = { Activity, BrainCircuit, Boxes, BriefcaseBusiness, ChartNoAxesCombined, Code2, Database, GitBranch, Lightbulb, MessagesSquare, PanelsTopLeft, RefreshCw, ShieldCheck, Sparkles, Target, Workflow };
export function resolveIcon(name: string): LucideIcon { return iconMap[name] ?? Activity; }

const PowerBIIcon: IconType = ({ size = 24, ...props }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}><path fill="currentColor" d="M4 18.5h3V8.8H4v9.7Zm4.6 0h3V5.4h-3v13.1Zm4.7 0h3V2.5h-3v16Zm4.7 0h2V10.9h-2v7.6Z" /></svg>;
const SqlServerIcon: IconType = ({ size = 24, ...props }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}><ellipse cx="12" cy="5" rx="7.5" ry="3" fill="currentColor" opacity=".95" /><path fill="currentColor" opacity=".72" d="M4.5 5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5c0 1.66-3.36 3-7.5 3S4.5 6.66 4.5 5Zm0 7v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3Z" /></svg>;
const TableauIcon: IconType = ({ size = 24, ...props }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}><path fill="currentColor" d="M11 2h2v20h-2V2ZM2 11h20v2H2v-2Zm4-6h2v14H6V5Zm10 0h2v14h-2V5ZM4 8h16v2H4V8Zm0 6h16v2H4v-2Z" /></svg>;
export const toolIconMap: Record<string, IconType> = { Airflow: SiApacheairflow, Docker: SiDocker, Git: SiGit, GitHub: SiGithub, Jupyter: SiJupyter, PowerBI: PowerBIIcon, Python: SiPython, SqlServer: SqlServerIcon, Tableau: TableauIcon };
export function resolveToolIcon(name: string): IconType { return toolIconMap[name] ?? FaDatabase; }
