import {
  Boxes, ChartNoAxesColumnIncreasing, ClipboardList, Forklift, HardHat,
  Headset, MapPinned, RadioTower, Search, TrendingUp,
  UserRoundCheck, Workflow, type LucideIcon,
} from "lucide-react";

/** Maps content-layer icon keys to Lucide components, keeping content.ts framework-free. */
export const icons: Record<string, LucideIcon> = {
  search: Search,
  hardhat: HardHat,
  boxes: Boxes,
  forklift: Forklift,
  workflow: Workflow,
  headset: Headset,
  map: MapPinned,
  trending: TrendingUp,
  clipboard: ClipboardList,
  tower: RadioTower,
  support: UserRoundCheck,
  chart: ChartNoAxesColumnIncreasing,
};
