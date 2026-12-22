import {
  Boxes, Building, ChartColumn, ClipboardList, Cpu, Forklift, Handshake,
  Headset, Map, Radar, Search, TrendingUp,
  Truck, Users, Workflow, type LucideIcon,
} from "lucide-react";

/** Maps content-layer icon keys to Lucide components, keeping content.ts framework-free. */
export const icons: Record<string, LucideIcon> = {
  search: Search,
  users: Users,
  boxes: Boxes,
  forklift: Forklift,
  workflow: Workflow,
  headset: Headset,
  map: Map,
  trending: TrendingUp,
  clipboard: ClipboardList,
  radar: Radar,
  handshake: Handshake,
  chart: ChartColumn,
  cpu: Cpu,
  truck: Truck,
  building: Building,
};
