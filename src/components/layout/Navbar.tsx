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
        ? "text-white hover:text-yellow-300"
        : "text-[#2e3b63] hover:text-primary",
      location.pathname === path
        ? isScrolled
          ? "text-yellow-300"
          : "text-primary"
        : ""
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

          {/* LOGO */}
<Link to="/" className={`flex items-center ${noFocusRing}`}>
  {!isAuthenticated ? (
    /* BEFORE LOGIN → TEXT LOGO */
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "font-extrabold tracking-wide transition-all duration-300 select-none",
        isScrolled
          ? "text-white text-2xl"
          : "text-[#2e3b63] text-3xl md:text-4xl"
      )}
    >
      Amar Hall
    </motion.span>
  ) : (
    /* AFTER LOGIN → ORIGINAL IMAGE LOGO */
    <motion.div whileHover={{ scale: 1.05 }}>
      <img
        src="/banner.png"
        alt="Logo"
        className="object-contain w-15 h-12 transition-all duration-300 drop-shadow-sm"
      />
    </motion.div>
  )}
</Link>

          {/* Spacer when NOT logged in */}
          {!isAuthenticated && <div className="flex-1" />}

          {/* Desktop Navigation (Only After Login) */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className={linkClasses(link.path)}>
                  {link.name}
                </Link>
              ))}

              <Link to="/payments" className={linkClasses("/payments")}>
                Payments
              </Link>

              {isSupervisor && (
                <Link to="/notices" className={linkClasses("/notices")}>
                  Notices
                </Link>
              )}
            </div>
          )}

          {/* RIGHT SIDE */}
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

            {/* USER / LOGIN */}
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
                      <p className="text-xs text-muted-foreground capitalize">
                        {user?.role}
                      </p>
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
                <Link to="/login">
                  <Button
                    className={cn(
                      "px-5 font-medium rounded-xl transition-all duration-300",
                      isScrolled
                        ? "bg-white text-[#2e3b63] hover:bg-yellow-300"
                        : "bg-[#2e3b63] text-white hover:bg-[#1f2a4d]"
                    )}
                  >
                    Login
                  </Button>
                </Link>
              )}
            </div>

            {/* MOBILE MENU BUTTON */}
            {isAuthenticated && (
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-lg bg-secondary ${noFocusRing}`}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-[#F0F0DB] dark:bg-[#2e3b63] p-4 rounded-b-lg shadow-lg mt-1 flex flex-col gap-2"
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}