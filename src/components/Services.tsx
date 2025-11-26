import { Code, Smartphone, Palette, Globe, Layers, Headphones } from "lucide-react";
import { Card } from "./ui/card";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom web applications built with cutting-edge technologies, responsive design, and scalable architecture.",
    gradient: "from-blue-400 to-cyan-500"
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android with seamless user experiences.",
    gradient: "from-blue-500 to-sky-500"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that engage users and drive conversions with modern design principles.",
    gradient: "from-cyan-400 to-blue-500"
  },
  {
    icon: Code,
    title: "App Development",
    description: "End-to-end application development services from concept to deployment and maintenance.",
    gradient: "from-sky-400 to-blue-500"
  },
  {
    icon: Layers,
    title: "Portfolio Creation",
    description: "Stunning portfolio websites that showcase your work and help you stand out from the competition.",
    gradient: "from-blue-400 to-indigo-500"
  },
  {
    icon: Headphones,
    title: "Software Support",
    description: "Comprehensive technical support and maintenance services to keep your applications running smoothly.",
    gradient: "from-cyan-500 to-blue-400"
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-4 mx-auto"></div>
          </div>
          <h2 className="text-4xl lg:text-6xl mb-4 text-white">
            Our <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We offer comprehensive software solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-8 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 group cursor-pointer border-2 border-gray-800 hover:border-blue-500/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm relative overflow-hidden hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${service.gradient} mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-blue-500/30`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl mb-3 group-hover:text-blue-400 transition-colors text-white">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Bottom accent line */}
                  <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500 rounded-full"></div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}