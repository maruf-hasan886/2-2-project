import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "University Hall, Campus Road\nDhaka 1000, Bangladesh",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+880 1712-000000\n+880 1712-000001",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@hallhub.edu\nsupport@hallhub.edu",
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: "Sunday - Thursday: 9 AM - 5 PM\nFriday - Saturday: Closed",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const cardGradients = ["#E5E3D4", "#E5E3D4", "#E5E3D4"];

  // ✅ FORMSPREE CONNECTED SUBMIT FUNCTION
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xandoyrr", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast({
          title: "Message Sent ✅",
          description:
            "Thank you for contacting us. We'll respond within 24 hours.",
        });

        form.reset();
      } else {
        toast({
          title: "Error ❌",
          description: "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      toast({
        title: "Network Error",
        description: "Please check your internet connection.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Contact</span>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Get in Touch
            </h1>
            <p className="text-black font-normal">
              Have questions or need assistance? We're here to help.
              Reach out to us through any of the channels below.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-4"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="p-5 rounded-2xl text-black shadow-lg"
                style={{
                  background:
                    cardGradients[index % cardGradients.length],
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-black/10 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-black" />
                  </div>

                  <div>
                    <h3 className="font-semibold mb-1">{info.title}</h3>
                    <p className="text-sm text-black whitespace-pre-line font-normal">
                      {info.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div
              className="p-8 rounded-2xl text-black shadow-lg"
              style={{ background: cardGradients[1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-black/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Send us a Message</h2>
                  <p className="text-sm text-black font-normal">
                    We'll get back to you within 24 hours
                  </p>
                </div>
              </div>

              {/* ✅ FORM */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-black">
                      Full Name *
                    </label>
                    <Input
                      name="Full Name"
                      required
                      className="h-12 bg-white/40 border-0 text-black placeholder:text-gray-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-black">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="Email"
                      required
                      className="h-12 bg-white/40 border-0 text-black placeholder:text-gray-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">
                    Phone Number
                  </label>
                  <Input
                    name="Phone"
                    className="h-12 bg-white/40 border-0 text-black placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">
                    Subject *
                  </label>
                  <Input
                    name="Subject"
                    required
                    className="h-12 bg-white/40 border-0 text-black placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-black">
                    Message *
                  </label>
                  <Textarea
                    name="Message"
                    required
                    rows={5}
                    className="bg-white/40 border-0 resize-none text-black placeholder:text-gray-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 text-base"
                  style={{ backgroundColor: "#213448", color: "#fff" }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          className="mt-8 rounded-2xl overflow-hidden h-[300px] flex items-center justify-center text-black shadow-lg"
          style={{ background: cardGradients[2] }}
        >
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto text-black mb-4" />
            <p className="text-black font-normal">
              Interactive map coming soon
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}