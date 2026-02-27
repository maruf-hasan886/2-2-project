import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X, Building2, LogOut, User, Shield, GraduationCap } from "lucide-react";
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-primary shadow-lg" : "bg-white shadow-none"
    )}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 10 }}
              className={cn("p-2 rounded-lg", isScrolled ? "bg-white/20 text-white" : "bg-primary/10 text-primary")}
            >
              <Building2 className="w-6 h-6" />
            </motion.div>
            <span className={cn("font-bold text-xl", isScrolled ? "text-white" : "text-primary")}>JU Hall Management</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated && navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "nav-link px-4 py-2 rounded-lg transition-all duration-200",
                  location.pathname === link.path && "nav-link-active bg-primary/10",
                  isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                )}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                to="/payments"
                className={cn(
                  "nav-link px-4 py-2 rounded-lg transition-all duration-200",
                  location.pathname === "/payments" && "nav-link-active bg-primary/10",
                  isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                )}
              >
                Payments
              </Link>
            )}
            {isAuthenticated && (
              <Link
                to="/notices"
                className={cn(
                  "nav-link px-4 py-2 rounded-lg transition-all duration-200",
                  location.pathname === "/notices" && "nav-link-active bg-primary/10",
                  isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                )}
              >
                Notices
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={cn("p-2 rounded-lg transition-colors", isScrolled ? "bg-white/20 hover:bg-white/30" : "bg-gray-100 hover:bg-gray-200")}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className={cn("w-5 h-5", isScrolled ? "text-yellow-300" : "text-warning")} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className={cn("w-5 h-5", isScrolled ? "text-white" : "text-primary")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Auth Buttons / User Menu */}
            <div className="hidden md:flex items-center gap-2">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className={cn("gap-2", isScrolled ? "bg-white/20 border-white/30 text-white hover:bg-white/30" : "border-gray-300 text-gray-700 hover:bg-gray-100")}>
                      {isSupervisor ? (
                        <Shield className={cn("w-4 h-4", isScrolled ? "text-white" : "text-primary")} />
                      ) : (
                        <GraduationCap className={cn("w-4 h-4", isScrolled ? "text-white" : "text-primary")} />
                      )}
                      <span className="max-w-[100px] truncate">{user?.name}</span>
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
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/register">
                  <Button variant="ghost" className={cn("font-medium", isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100")}>
                    Register
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn("md:hidden p-2 rounded-lg transition-colors", isScrolled ? "bg-white/20 hover:bg-white/30 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700")}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className={cn("md:hidden overflow-hidden", isScrolled ? "bg-primary/80" : "bg-white border-t border-gray-200")}
            >
              <div className="py-4 space-y-2">
                {isAuthenticated ? (
                  <>
                    {navLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "block px-4 py-3 rounded-lg transition-all duration-200",
                          location.pathname === link.path && "nav-link-active bg-primary/10",
                          isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                        )}
                      >
                        {link.name}
                      </Link>
                    ))}

                    <Link
                      to="/payments"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-lg transition-all duration-200",
                        location.pathname === "/payments" && "nav-link-active bg-primary/10",
                        isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      Payments
                    </Link>

                    <Link
                      to="/notices"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-lg transition-all duration-200",
                        location.pathname === "/notices" && "nav-link-active bg-primary/10",
                        isScrolled ? "text-white hover:bg-white/20" : "text-gray-700 hover:bg-gray-100"
                      )}
                    >
                      Notices
                    </Link>

                    <div className="pt-4">
                      <div className={cn("px-4 py-2 rounded-lg flex items-center gap-2", isScrolled ? "bg-white/20" : "bg-gray-100")}>
                        {isSupervisor ? (
                          <Shield className={cn("w-4 h-4", isScrolled ? "text-white" : "text-primary")} />
                        ) : (
                          <GraduationCap className={cn("w-4 h-4", isScrolled ? "text-white" : "text-primary")} />
                        )}
                        <div>
                          <p className={cn("text-sm font-medium", isScrolled ? "text-white" : "text-gray-900")} >{user?.name}</p>
                          <p className={cn("text-xs capitalize", isScrolled ? "text-white/70" : "text-muted-foreground")} >{user?.role}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        className={cn("w-full text-destructive", isScrolled ? "bg-white/20 border-white/30 hover:bg-white/30" : "border-gray-300 hover:bg-gray-100")}
                        onClick={() => {
                          handleLogout();
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="py-4 px-4">
                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Register
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
