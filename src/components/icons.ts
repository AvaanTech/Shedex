import {
  Boxes, ChartNoAxesColumnIncreasing, ClipboardList, Forklift, GraduationCap, HardHat,
  Headset, Heart, Lightbulb, MapPinned, RadioTower, Scale, Search, Target, TrendingUp,
  UserRoundCheck, UsersRound, Workflow, type LucideIcon,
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
  scale: Scale,
  graduation: GraduationCap,
  lightbulb: Lightbulb,
  target: Target,
  heart: Heart,
  users: UsersRound,
};
