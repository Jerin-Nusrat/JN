import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const navGroups = [
  { label: "Products", items: ["Shoppable Videos", "Live Commerce", "AI Personalization", "Stories"] },
  { label: "Solutions", items: ["Fashion & Apparel", "Beauty & Cosmetics", "Home & Lifestyle", "Electronics"] },
  { label: "Resources", items: ["Help Center", "Documentation", "Case Studies", "Changelog"] },
];

export default function Header({ onBookDemo, onStartFree }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/85 backdrop-blur-xl border-b border-[#efefef]" : "bg-transparent"
      }`}
      style={{ animation: "floaty 0s" }}
    >
      <div className="container-mx flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#top" data-testid="brand-logo" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-[#111] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#7B4DFF] to-[#FF8A4C] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 5l10 7-10 7V5z" fill="currentColor" />
            </svg>
          </div>
          <span className="font-semibold text-[17px] tracking-tight text-[#111]">ClipMat</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2">
          {navGroups.slice(0, 1).map((g) => (
            <NavMenu key={g.label} group={g} />
          ))}
          <a href="#testimonials" className="nav-link" data-testid="nav-success">Success Stories</a>
          {navGroups.slice(1).map((g) => (
            <NavMenu key={g.label} group={g} />
          ))}
          <a href="#pricing" className="nav-link" data-testid="nav-pricing">Pricing</a>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button onClick={onBookDemo} data-testid="nav-book-demo" className="nav-link">Book Demo</button>
          <button onClick={onStartFree} data-testid="nav-start-free" className="btn-primary ripple">Start Free</button>
        </div>

        {/* Mobile toggle */}
        <button
          data-testid="mobile-menu-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden w-10 h-10 rounded-full border border-[#efefef] flex items-center justify-center"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div data-testid="mobile-menu" className="lg:hidden bg-white border-t border-[#efefef]">
          <div className="container-mx py-5 flex flex-col gap-2">
            {[...navGroups.slice(0, 1), { label: "Success Stories" }, ...navGroups.slice(1), { label: "Pricing" }].map((g) => (
              <a key={g.label} href={`#${g.label.toLowerCase().replace(/ /g, "-")}`} className="py-3 text-[15px] font-medium text-[#111] border-b border-[#f5f5f5]">
                {g.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <button onClick={onBookDemo} className="btn-secondary justify-center w-full">Book Demo</button>
              <button onClick={onStartFree} className="btn-primary justify-center w-full">Start Free</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavMenu({ group }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="nav-link flex items-center gap-1" data-testid={`nav-${group.label.toLowerCase()}`}>
          {group.label} <ChevronDown className="w-3.5 h-3.5 mt-[1px]" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="rounded-2xl border-[#efefef] shadow-xl p-2 min-w-[220px]">
        {group.items.map((item) => (
          <DropdownMenuItem key={item} className="rounded-xl py-2.5 px-3 text-[14px] cursor-pointer">
            {item}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
