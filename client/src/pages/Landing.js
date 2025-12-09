import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiHome, FiUsers, FiTrendingUp, FiShield, FiZap, FiGlobe } from 'react-icons/fi';

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            🏠 PropertyHub
          </div>
          <div className="flex gap-4">
            <Link to="/login" className="text-gray-600 hover:text-gray-900 font-semibold transition">
              Sign In
            </Link>
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Find Your Perfect <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Property</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover, compare, and invest in properties with confidence. Our AI-powered platform makes real estate simple, transparent, and accessible to everyone.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition transform hover:scale-105">
                  Start Exploring <FiArrowRight />
                </Link>
                <a href="#features" className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded-lg font-semibold transition">
                  Learn More
                </a>
              </div>
              <div className="mt-12 flex gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FiCheck className="text-green-600" size={20} />
                  <span>10,000+ Properties</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiCheck className="text-green-600" size={20} />
                  <span>AI-Powered Insights</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiCheck className="text-green-600" size={20} />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-3xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
                <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-sm text-blue-100 mb-2">Featured Property</p>
                    <h3 className="text-2xl font-bold mb-2">Downtown Luxury Apartment</h3>
                    <p className="text-blue-100 mb-4">3 Bed • 2 Bath • 2,500 sqft</p>
                    <div className="flex justify-between items-center">
                      <p className="text-3xl font-bold">$450,000</p>
                      <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
                        View
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">98%</p>
                      <p className="text-sm text-blue-100">Satisfaction</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold">24h</p>
                      <p className="text-sm text-blue-100">Response Time</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose PropertyHub?</h2>
            <p className="text-xl text-gray-600">Everything you need for smart property decisions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
                <FiHome size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Search</h3>
              <p className="text-gray-600">Advanced filters and AI recommendations to find your perfect property in seconds.</p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition">
                <FiTrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Market Insights</h3>
              <p className="text-gray-600">Real-time market data, price trends, and investment analysis powered by AI.</p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition">
                <FiUsers size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Direct Connect</h3>
              <p className="text-gray-600">Message sellers directly, schedule viewings, and negotiate offers seamlessly.</p>
            </div>

            {/* Feature 4 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-600 group-hover:text-white transition">
                <FiShield size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Safe</h3>
              <p className="text-gray-600">Bank-level security, verified listings, and dispute resolution support.</p>
            </div>

            {/* Feature 5 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-600 group-hover:text-white transition">
                <FiZap size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Assistant</h3>
              <p className="text-gray-600">24/7 AI support for property questions, lease terms, and investment advice.</p>
            </div>

            {/* Feature 6 */}
            <div className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-blue-200 transition">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
                <FiGlobe size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Global Access</h3>
              <p className="text-gray-600">Browse properties worldwide with multi-currency support and local expertise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">10K+</p>
              <p className="text-blue-100">Active Properties</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">50K+</p>
              <p className="text-blue-100">Happy Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">$2B+</p>
              <p className="text-blue-100">Transactions</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">98%</p>
              <p className="text-blue-100">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple steps to find your dream property</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Sign Up', desc: 'Create your free account in seconds' },
              { num: '2', title: 'Search', desc: 'Browse thousands of properties' },
              { num: '3', title: 'Connect', desc: 'Message sellers directly' },
              { num: '4', title: 'Invest', desc: 'Complete your transaction' }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-6 -right-4 text-blue-300 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Find Your Perfect Property?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of satisfied users who've found their ideal properties on PropertyHub.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition transform hover:scale-105 text-lg">
              Get Started Now <FiArrowRight />
            </Link>
            <a href="#how-it-works" className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold transition text-lg">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">PropertyHub</h3>
              <p className="text-sm">Making real estate simple, transparent, and accessible.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 PropertyHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
