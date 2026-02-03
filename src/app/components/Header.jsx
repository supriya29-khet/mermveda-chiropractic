import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Dr. Mulik" },
    { path: "/treatments", label: "Treatments Hub" },
    { path: "/clinics", label: "Clinics" },
    { path: "/success-stories", label: "Patient Stories" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#0A2351]/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center border border-gray-300">
              <span className="text-xs text-gray-500 font-medium">LOGO</span>
            </div>

            <div className="hidden md:block">
              <div
                className="text-[#0A2351] font-bold text-lg leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Mermveda
              </div>
              <div className="text-[#2BB5B1] text-xs">
                Chiropractic & Wellness
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? "text-[#0A2351] border-b-2 border-[#2BB5B1] pb-1"
                    : "text-[#0A2351]/70 hover:text-[#0A2351]"
                }`}
                aria-current={isActive(item.path) ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Button
              onClick={() => window.open("tel:9595989374", "_self")}
              className="hidden md:inline-flex bg-[#0A2351] hover:bg-[#0A2351]/90 text-white"
              aria-label="Call clinic"
            >
              Call: 9595989374
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#0A2351]"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#0A2351]/10">
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? "bg-[#F0F7FF] text-[#0A2351] font-medium"
                      : "text-[#0A2351]/70 hover:bg-[#F0F7FF]"
                  }`}
                  aria-current={isActive(item.path) ? "page" : undefined}
                >
                  {item.label}
                </button>
              ))}

              <Button
                onClick={() => window.open("tel:9595989374", "_self")}
                className="bg-[#0A2351] hover:bg-[#0A2351]/90 text-white"
                aria-label="Call clinic"
              >
                Call: 9595989374
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
