import { Button } from "@/components/ui/button";

export default function Navbar() {
  const links = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
  ];
  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight uppercase">
          Gunawan
        </a>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <Button variant="default" size="xs">
            Hire Me
          </Button>
        </div>
      </div>
    </nav>
  );
}
