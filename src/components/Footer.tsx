import { Facebook, Twitter, Linkedin, Instagram, Github } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-12 border-t border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-4">
              Zevrotech Software Solution
            </h3>
            <p className="text-gray-400 mb-4">
              Transforming ideas into digital reality with cutting-edge technology 
              and innovative solutions. Your trusted partner for all software development needs.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-all duration-300 border border-gray-800 hover:border-blue-500/50"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-all duration-300 border border-gray-800 hover:border-blue-500/50"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-all duration-300 border border-gray-800 hover:border-blue-500/50"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-all duration-300 border border-gray-800 hover:border-blue-500/50"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-600 transition-all duration-300 border border-gray-800 hover:border-blue-500/50"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-blue-400">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Web Development</li>
              <li className="text-gray-400">Mobile Apps</li>
              <li className="text-gray-400">UI/UX Design</li>
              <li className="text-gray-400">Portfolio Creation</li>
              <li className="text-gray-400">Software Support</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 text-center text-gray-400">
          <p>© {currentYear} Zevrotech Software Solution. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}