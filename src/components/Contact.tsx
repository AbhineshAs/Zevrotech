import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast.success(
      "Message sent successfully! We'll get back to you soon.",
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Animated orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-4 mx-auto"></div>
          </div>
          <h2 className="text-4xl lg:text-6xl mb-4 text-white">
            Get In{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to start your project? Contact us today for a
            free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl mb-6 text-white">
                Let's Build Something Amazing Together
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                Have a project in mind? We'd love to hear about
                it. Our team is ready to bring your vision to
                life with cutting-edge technology and
                exceptional design.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="p-6 flex items-start gap-4 border-2 border-gray-800 hover:border-blue-500/50 transition-all duration-300 bg-gray-800/50 backdrop-blur-sm group hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-x-2">
                <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-2 text-white text-lg">
                    Email Us
                  </h4>
                  <p className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">
                    abhineshas996@mail.com
                  </p>
                  <p className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">
                    support@zevrotech.com
                  </p>
                </div>
              </Card>

              <Card className="p-6 flex items-start gap-4 border-2 border-gray-800 hover:border-blue-500/50 transition-all duration-300 bg-gray-800/50 backdrop-blur-sm group hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-x-2">
                <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-2 text-white text-lg">
                    Call Us
                  </h4>
                  <p className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">
                    +91 9061218582
                  </p>
                  <p className="text-gray-400 hover:text-blue-400 transition-colors cursor-pointer">
                    +1 (555) 987-6543
                  </p>
                </div>
              </Card>

              <Card className="p-6 flex items-start gap-4 border-2 border-gray-800 hover:border-blue-500/50 transition-all duration-300 bg-gray-800/50 backdrop-blur-sm group hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-x-2">
                <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-600 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="mb-2 text-white text-lg">
                    Visit Us
                  </h4>
                  <p className="text-gray-400">
                    Zevrotech ,India,Kerala
                  </p>
                  <p className="text-gray-400">
                    Trivandrum, Nedumagadu 695541
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur-xl opacity-20"></div>

            <Card className="p-8 border-2 border-gray-800 bg-gray-800/70 backdrop-blur-sm relative">
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm mb-2 text-gray-300"
                  >
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm mb-2 text-gray-300"
                  >
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm mb-2 text-gray-300"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className="w-full bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-300"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm mb-2 text-gray-300"
                  >
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    required
                    rows={5}
                    className="w-full bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-300 hover:scale-105 group"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}