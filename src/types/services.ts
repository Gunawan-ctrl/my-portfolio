import type { LucideIcon } from "lucide-react";

export interface Service {
  no: string;
  title: string;
  description: string;
  icon: LucideIcon;
  services?: {
    title: string;
  }[];
}
