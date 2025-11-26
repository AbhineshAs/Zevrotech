import { Target, Users, Award, Zap } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To empower businesses with innovative software solutions that drive growth and success."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced developers, designers, and consultants dedicated to your project's success."
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "Rigorous testing and quality control to deliver bug-free, high-performance solutions."
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Agile methodology ensures rapid development without compromising quality."
  }
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f633_1px,transparent_1px),linear-gradient(to_bottom,#3b82f633_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-4 mx-auto"></div>
          </div>
          <h2 className="text-4xl lg:text-6xl mb-4 text-white">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">Zevrotech</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We are a passionate team of developers, designers, and innovators committed to 
            transforming your ideas into powerful digital solutions that make a real impact.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-500 border-2 border-gray-800 hover:border-blue-500/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm group hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/5 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="inline-flex p-5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl mb-3 text-white group-hover:text-blue-400 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <div className="relative">
          {/* Glow effect behind card */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-700 rounded-2xl blur-xl opacity-30"></div>
          
          <div className="relative bg-gradient-to-r from-blue-600 to-cyan-700 rounded-2xl p-8 lg:p-12 text-white shadow-2xl shadow-blue-500/30 border border-blue-500/30 overflow-hidden">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
            </div>
            
            <div className="max-w-3xl mx-auto text-center relative z-10">
              <h3 className="text-3xl lg:text-4xl mb-8">Why Choose Zevrotech?</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="group cursor-pointer hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl lg:text-6xl mb-3 group-hover:animate-pulse">2+</div>
                  <p className="text-blue-100">Years Experience</p>
                </div>
                <div className="group cursor-pointer hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl lg:text-6xl mb-3 group-hover:animate-pulse">100%</div>
                  <p className="text-blue-100">Client Satisfaction</p>
                </div>
                <div className="group cursor-pointer hover:scale-110 transition-transform duration-300">
                  <div className="text-5xl lg:text-6xl mb-3 group-hover:animate-pulse">24/7</div>
                  <p className="text-blue-100">Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}