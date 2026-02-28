import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, LogOut, Shield, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Floors", path: "/floors" },
  { name: "Search", path: "/search" },
  { name: "Emergency", path: "/emergency" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, isSupervisor } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const noFocusRing =
    "focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:outline-none";

  const linkClasses = (path) =>
    cn(
      `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${noFocusRing}`,
      isScrolled
        ? "text-white hover:text-yellow-300 bg-transparent"
        : "text-[#2e3b63] hover:text-primary bg-transparent",
      location.pathname === path ? (isScrolled ? "text-yellow-300" : "text-primary") : ""
    );

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-[#2e3b63] shadow-lg h-14" : "bg-[#F0F0DB] h-16"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link to="/" className={`flex items-center gap-2 group ${noFocusRing}`}>
  <motion.div whileHover={{ scale: 1.05 }}>
    <img
      src="/banner.png"
      className={cn(
        "object-contain transition-all duration-300 drop-shadow-sm",
        isScrolled ? "w-15 h-15" : "w-15 h-15"
      )}
    />
  </motion.div>
  <motion.span
    className={cn(
      "font-bold text-xl transition-all duration-300",
      isScrolled ? "text-white text-lg" : "text-[#2e3b63] text-xl"
    )}
    whileHover={{ scale: 1.05 }}
  >

  </motion.span>
</Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated &&
              navLinks.map((link) => (
                <Link key={link.path} to={link.path} className={linkClasses(link.path)}>
                  {link.name}
                </Link>
              ))}

            {isAuthenticated && (
              <Link to="/payments" className={linkClasses("/payments")}>
                Payments
              </Link>
            )}

            {isAuthenticated && isSupervisor && (
              <Link to="/notices" className={linkClasses("/notices")}>
                Notices
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all bg-secondary ${noFocusRing}`}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-warning" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </motion.button>

            {/* User Menu */}
            <div className="hidden md:flex items-center gap-2">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className={`gap-2 ${noFocusRing}`}>
                      {isSupervisor ? (
                        <Shield className="w-4 h-4 text-primary" />
                      ) : (
                        <GraduationCap className="w-4 h-4 text-primary" />
                      )}
                      <span className="max-w-[120px] truncate">{user?.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login" className={noFocusRing}>
                  <Button variant="ghost" className={noFocusRing}>
                    Login
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg bg-secondary hover:bg-secondary/80 ${noFocusRing}`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-[#F0F0DB] dark:bg-[#2e3b63] p-4 rounded-b-lg shadow-lg mt-1 flex flex-col gap-2"
            >
              {isAuthenticated ? (
                <>
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={linkClasses(link.path)}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}

                  <Link
                    to="/payments"
                    className={linkClasses("/payments")}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Payments
                  </Link>

                  {isSupervisor && (
                    <Link
                      to="/notices"
                      className={linkClasses("/notices")}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Notices
                    </Link>
                  )}
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full">Login</Button>
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}