import type { About } from "@/types";
import { User, Mail, Phone, MapPin, Layers, Circle } from "lucide-react";

export const ABOUT: About[] = [
  {
    icon: User,
    title: "Name",
    value: "Gunawan",
  },
  {
    icon: Mail,
    title: "Email",
    value: "gunawan@example.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+62 812 3456 7890",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Jakarta, Indonesia",
  },
  {
    icon: Layers,
    title: "Specialty",
    value: "React • Vue • Tailwind CSS",
  },
  {
    icon: Circle,
    title: "Availability",
    value: "Open To Work",
  },
];
