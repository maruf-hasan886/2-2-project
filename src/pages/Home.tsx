import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  Shield,
  Search,
  Ambulance,
  MessageCircle,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const images = ["/hall%202.jpeg"];

const features = [
  {
    icon: Building2,
    title: "Room Management",
    description:
      "Efficiently manage floors and rooms with our intuitive interface. Track occupancy and allocations in real-time.",
  },
  {
    icon: Users,
    title: "Student Profiles",
    description:
      "Comprehensive student profiles with all essential information. Easy access to contact details and academic info.",
  },
  {
    icon: Search,
    title: "Smart Search",
    description:
      "Powerful search functionality to find students by name, room, department, or district instantly.",
  },
  {
    icon: Ambulance,
    title: "Emergency Services",
    description:
      "One-click emergency assistance. Request ambulance or medical help immediately when needed.",
  },
  {
    icon: Shield,
    title: "Secure Access",
    description:
      "Role-based access control for administrators and supervisors. Keep your data safe and organized.",
  },
  {
    icon: MessageCircle,
    title: "AI Assistant",
    description:
      "24/7 AI-powered chatbot to answer questions about registration, rules, and provide guidance.",
  },
];

const featureColors = [
  "from-pink-500 to-yellow-400",
  "from-indigo-500 to-purple-500",
  "from-emerald-400 to-teal-600",
  "from-rose-500 to-orange-400",
  "from-sky-500 to-blue-600",
  "from-amber-400 to-rose-500",
];

const stats = [
  { value: "2", label: "Floors" },
  { value: "80", label: "Rooms" },
  { value: "320", label: "Capacity" },
  { value: "24/7", label: "Support" },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero with slideshow background */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              alt={`Hall ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />
        </div>

        <div className="container mx-auto px-4 relative z-10 min-h-[72vh] flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4 text-white" />
            Modern Hall Management System
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Welcome to <span className="text-gradient">JU Hall Management</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-black font-medium mb-8 max-w-2xl mx-auto bg-white/80 px-6 py-4 rounded-lg backdrop-blur-sm"
          >
            A comprehensive digital solution for managing university hall accommodations.
            Track rooms, manage students, handle emergencies, and more — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/floors">
              <Button size="lg" className="glow-button text-base px-8 gap-2">
                Explore Floors
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="text-base px-8">
                Register Now
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Stats overlay under hero */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative z-20 -mt-12 container mx-auto px-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-6 rounded-2xl text-center bg-white/80">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our system provides all the tools necessary for efficient hall management
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative overflow-hidden rounded-2xl p-6 transform transition-all hover:scale-[1.02] group bg-transparent"
              >
                <div className={`absolute -inset-1 bg-gradient-to-br ${featureColors[index % featureColors.length]} opacity-90 blur-2xl scale-105 transform transition-transform duration-500 group-hover:scale-110`} />
                <div className="relative z-10 bg-transparent">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${featureColors[index % featureColors.length]} text-white shadow-lg transform transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6`}>
                    <feature.icon className="w-6 h-6 transition-transform duration-500 group-hover:rotate-12" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-white/90">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 md:p-16 text-center"
          >
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
              <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Join our hall management system today and experience seamless accommodation management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button size="lg" variant="secondary" className="text-base px-8 gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Register Now
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              <span className="font-semibold text-gradient">Amar Hall</span>
            </div>
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Amar Hall. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
