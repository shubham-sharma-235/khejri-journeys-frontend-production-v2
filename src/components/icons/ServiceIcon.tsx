import { BedDouble, Car, Compass, Crown, Landmark, Map, Palette, Plane, Sparkles, TreePine, Users, type LucideIcon } from "lucide-react";
import type { ServiceIcon } from "@/types/travel";

const icons: Record<ServiceIcon, LucideIcon> = {
  map: Map,
  landmark: Landmark,
  car: Car,
  plane: Plane,
  bed: BedDouble,
  compass: Compass,
  users: Users,
  crown: Crown,
  palette: Palette,
  sparkles: Sparkles,
  trees: TreePine,
};

export function ServiceIconGlyph({ icon, className }: { icon: ServiceIcon; className?: string }) {
  const Icon = icons[icon];
  return <Icon className={className} strokeWidth={1.4} aria-hidden="true" />;
}
