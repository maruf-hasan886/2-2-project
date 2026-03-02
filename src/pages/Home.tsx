import { motion } from "framer-motion";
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
  return (
    <div className="min-h-screen">
      {/* Hero with video background */}
      <section className="relative overflow-hidden min-h-[110vh]">
        <video
  src="/videos/home-video.mp4"
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
  onLoadedData={(e) => e.currentTarget.play()} 
/>
        <div className="absolute inset-0 bg-black/40" /> {/* overlay for text visibility */}

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center text-center min-h-[72vh]">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            Welcome to <span className="text-gradient">JU Hall Management</span>
          </motion.h1>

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

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#2e3b63]">
  Everything You Need
</h2>

      <p className="text-muted-foreground max-w-2xl mx-auto">
        Our system provides all the tools necessary for efficient hall management
      </p>
    </motion.div>

    {/* Features Section */}
<section className="py-5 bg-secondary/30">
  {/* <div className="container mx-auto px-4"> */}

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center mb-16"
    >
    </motion.div>

    {/* Feature Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{
            y: -10,
            scale: 1.05,
            transition: { duration: 0.3, ease: "easeOut" },
          }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-2xl p-6 cursor-pointer
                     bg-[#F0F0DB] shadow-md transition-all duration-300
                     hover:bg-[#2e3b63]"
        >
          {/* Icon */}
          <motion.div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4
                       bg-[#2e3b63] text-white transition-all duration-300"
            whileHover={{
              backgroundColor: "#FACC15",
              color: "#1D546D",
              y: -2,
              rotate: 6,
              transition: { duration: 0.3 },
            }}
          >
            <feature.icon className="w-6 h-6" />
          </motion.div>

          {/* Title */}
          <h3
            className="text-xl font-bold mb-2 text-[#2e3b63]
                       transition-colors duration-300 group-hover:text-white"
          >
            {feature.title}
          </h3>

          {/* Description */}
          <p
            className="text-[#1D546D]/80 font-medium
                       transition-colors duration-300 group-hover:text-white"
          >
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  {/* </div> */}
</section>

  </div>
</section>
     
{/* CTA Section */}
<section className="py-0">
  <div className="container mx-auto px-4">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2e3b63] via-[#3b4a7a] to-[#5c6b9f] p-8 md:p-16 text-center shadow-lg"
    >
      <div className="relative z-10">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          Ready to Get Started?
        </motion.h2>

        {/* Description */}
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Join our hall management system today and experience seamless accommodation management.
        </p>

        {/* Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 text-base font-medium border-2 border-white text-white rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white hover:text-[#2e3b63] transition-all duration-300 shadow-md"
            >
              Contact Us
            </motion.button>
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
        <Building2 className="w-5 h-5 text-[#2e3b63]" />
        <span className="font-semibold text-[#2e3b63]">Amar Hall</span>
      </div>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Amar Hall. All rights reserved.
      </p>
    </div>
  </div>
</footer>
    </div>
  );
}