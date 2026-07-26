import heroImage from "@/assets/image.png";
import { Button } from "@/components/ui/button";

import {
  InstagramLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";

import {
  ArrowRight,
  Circle,
  Download,
  Layers,
  Mail,
  MapPin,
  Phone,
  User,
  type LucideIcon,
} from "lucide-react";

const INFO = [
  {
    icon: User,
    title: "Name",
    value: "Gunawan",
  },
  {
    icon: Mail,
    title: "Email",
    value: "gunawan.rct@gmail.com",
    highlight: true,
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
    success: true,
  },
];

const SOCIALS = [
  {
    icon: LinkedInLogoIcon,
    href: "#",
  },
  {
    icon: InstagramLogoIcon,
    href: "#",
  },
  {
    icon: TwitterLogoIcon,
    href: "#",
  },
  {
    icon: Mail,
    href: "mailto:gunawan.rct@gmail.com",
  },
];

interface AboutInfoCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  highlight?: boolean;
  success?: boolean;
}

function AboutInfoCard({
  icon: Icon,
  title,
  value,
  highlight,
  success,
}: AboutInfoCardProps) {
  return (
    <div className="card card-hover p-4">
      <div className="flex items-center gap-4">
        <div className="flex size-11 items-center justify-center rounded-xl bg-surface">
          <Icon
            className={`size-5 ${
              success ? "fill-success text-success" : "text-primary"
            }`}
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            {title}
          </p>

          <h4
            className={`font-semibold ${
              success ? "text-success" : highlight ? "text-primary" : ""
            }`}
          >
            {value}
          </h4>
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <div className="relative hidden lg:block">
            <div className="card glow">
              <img
                src={heroImage}
                alt="Gunawan"
                className="w-full h-full md:h-[600px] rounded-2xl object-cover"
              />
            </div>

            <div className="border rounded-2xl bg-primary absolute -bottom-5 -right-5 w-[100px] h-[110px] flex flex-col px-5 py-4 items-center justify-center gap-1">
              <span className="text-3xl font-bold text-white">3+</span>

              <span className="text-center text-xs text-white font-bold">
                Years of Experience
              </span>
            </div>
          </div>

          {/* CONTENT */}

          <div className="space-y-8">
            <div className="mt-6 md:mt-0 text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2 mb-2">
              <span className="h-[0.5px] w-6 bg-cyan-400"></span> ABOUT ME
            </div>
            {/* <div className="badge">About Me</div> */}
            <div>
              <h2 className="text-heading font-black md:text-5xl">
                Who <span className="text-gradient">I Am</span>
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-body text-secondary">
                I'm Gunawan, a passionate Frontend Developer focused on building
                modern, responsive, and user-friendly web applications using
                React, Vue, TypeScript, and Tailwind CSS. I enjoy transforming
                UI designs into fast, accessible, and maintainable digital
                experiences.
              </p>
            </div>
            {/* INFO */}
            <div className="grid gap-4 sm:grid-cols-2">
              {INFO.map((item) => (
                <AboutInfoCard key={item.title} {...item} />
              ))}
            </div>
            {/* SOCIAL */}
            <div className="flex gap-3">
              {SOCIALS.map((social, index) => {
                const Icon = social.icon;

                return (
                  <a
                    key={index}
                    href={social.href}
                    className="card card-hover flex size-11 items-center justify-center"
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
            {/* BUTTON */}
            <div className="flex flex-wrap gap-4">
              <Button className="btn-primary">
                Hire Me
                <ArrowRight className="ml-2 size-4" />
              </Button>

              <Button variant="ghost" className="btn-outline">
                <Download className="mr-2 size-4" />
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
