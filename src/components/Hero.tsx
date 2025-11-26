import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full border border-blue-500/30 backdrop-blur-sm hover:bg-blue-500/20 transition-all duration-300">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span className="text-sm">Welcome to Innovation</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl text-white leading-tight">
              Transforming Ideas Into{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-sky-400 bg-clip-text text-transparent animate-gradient">
                Digital Reality
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 leading-relaxed">
              Zevrotech Software Solution provides cutting-edge web development, mobile applications, 
              UI/UX design, and comprehensive software support to help your business thrive in the digital age.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 hover:scale-105 transition-all duration-300 group"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToServices}
                className="border-2 border-blue-500/50 hover:border-blue-400 hover:text-blue-400 text-gray-300 hover:bg-blue-500/10 transition-all duration-300 hover:scale-105"
              >
                View Services
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  100+
                </div>
                <p className="text-sm text-gray-400 group-hover:text-blue-400 transition-colors">Projects Completed</p>
              </div>
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  50+
                </div>
                <p className="text-sm text-gray-400 group-hover:text-blue-400 transition-colors">Happy Clients</p>
              </div>
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  100%
                </div>
                <p className="text-sm text-gray-400 group-hover:text-blue-400 transition-colors">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl opacity-20 blur animate-pulse"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbXxlbnwxfHx8fDE3NjQwNzkzNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Software Development Team"
              className="relative rounded-2xl shadow-2xl shadow-blue-500/20 w-full h-auto object-cover border border-blue-500/20 group-hover:border-blue-500/40 transition-all duration-300 group-hover:scale-[1.02]"
            />
            {/* Decorative corner elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-blue-500/50 rounded-tl-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-blue-500/50 rounded-br-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}