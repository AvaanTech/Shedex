import {
  Boxes, Briefcase, Building, ChartColumn, ClipboardList, Cpu, Forklift, Handshake,
  Headset, LifeBuoy, Map, Newspaper, Radar, Search, SlidersHorizontal, TrendingUp,
  Truck, Users, Workflow, type LucideIcon,
} from "lucide-react";

/** Maps content-layer icon keys to Lucide components, keeping content.ts framework-free. */
export const icons: Record<string, LucideIcon> = {
  search: Search,
  users: Users,
  boxes: Boxes,
  forklift: Forklift,
  sliders: SlidersHorizontal,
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
  lifebuoy: LifeBuoy,
  briefcase: Briefcase,
  newspaper: Newspaper,
};
