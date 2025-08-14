import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Twitter, Github, MessageCircle, ArrowRight, Mail, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-50 via-white to-blue-50 border-t border-blue-100 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                DUV DAO
              </span>
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed text-base">
              Empowering communities through transparent, decentralized governance and collective decision-making for
              the future.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-white/80 backdrop-blur-sm transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-white/80 backdrop-blur-sm transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 bg-white/80 backdrop-blur-sm transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              Platform
              <div className="ml-2 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Governance
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Proposals
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Voting
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Treasury
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              Resources
              <div className="ml-2 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Documentation
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  API Reference
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Community
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 transition-all duration-200 flex items-center group"
                >
                  Support
                  <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Mail className="h-5 w-5 mr-2 text-blue-600" />
              Stay Updated
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Get the latest updates on governance proposals and platform developments.
            </p>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter your email"
                  className="flex-1 border-blue-200 focus:border-blue-500 bg-white/80 backdrop-blur-sm shadow-sm"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md hover:shadow-lg transition-all duration-300">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-100 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 text-sm mb-4 md:mb-0 flex items-center">
              <span>© 2025 DUV DAO. All rights reserved.</span>
              <div className="ml-3 w-1 h-1 bg-gray-400 rounded-full"></div>
              <span className="ml-3 text-xs bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent font-medium">
                Built with ❤️ for the community
              </span>
            </div>
            <div className="flex space-x-8 text-sm">
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:underline underline-offset-4"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:underline underline-offset-4"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200 hover:underline underline-offset-4"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
