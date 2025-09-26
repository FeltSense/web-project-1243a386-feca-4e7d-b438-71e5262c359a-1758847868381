'use client'

import { useState } from 'react'
import { Crown, Star, Shield, Zap, Users, Trophy, ChevronRight, Play } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'

interface FeatureProps {
  icon: React.ReactNode
  title: string
  description: string
}

interface GameProps {
  name: string
  category: string
  jackpot?: string
}

const Feature = ({ icon, title, description }: FeatureProps) => (
  <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300">
    <div className="text-yellow-400 mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </div>
)

const GameCard = ({ name, category, jackpot }: GameProps) => (
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-yellow-500/20 hover:border-yellow-500/40 transition-all duration-300 group">
    <div className="w-full h-32 bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-lg mb-4 flex items-center justify-center">
      <Play className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
    </div>
    <h4 className="text-white font-bold mb-1">{name}</h4>
    <p className="text-gray-400 text-sm mb-2">{category}</p>
    {jackpot && <p className="text-yellow-400 font-bold">{jackpot}</p>}
  </div>
)

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false)

  const handlePayment = async () => {
    setIsLoading(true)
    try {
      // Stripe payment integration would go here
      console.log('Processing payment...')
      setTimeout(() => setIsLoading(false), 2000)
    } catch (error) {
      console.error('Payment failed:', error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <header className="border-b border-yellow-500/20 backdrop-blur-sm bg-black/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Crown className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold text-white">Royal Ace Casino</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#games" className="text-gray-300 hover:text-yellow-400 transition-colors">Games</a>
              <a href="#promotions" className="text-gray-300 hover:text-yellow-400 transition-colors">Promotions</a>
              <a href="#vip" className="text-gray-300 hover:text-yellow-400 transition-colors">VIP</a>
            </nav>
            <div className="flex space-x-4">
              <button className="text-gray-300 hover:text-white transition-colors">Login</button>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-lg font-semibold transition-colors">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[casino-gaming] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Welcome to <span className="text-yellow-400">Royal Ace</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Experience the ultimate online casino with premium games, exclusive bonuses, and VIP treatment. 
            Join thousands of winners at the most trusted casino online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handlePayment}
              disabled={isLoading}
              className="bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center"
            >
              {isLoading ? 'Processing...' : 'Claim $1000 Bonus'}
              <ChevronRight className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300">
              Play Demo Games
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Why Choose <span className="text-yellow-400">Royal Ace?</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Feature
              icon={<Shield className="w-8 h-8" />}
              title="100% Secure"
              description="Bank-level encryption and licensed gaming ensure your funds and data are completely protected."
            />
            <Feature
              icon={<Zap className="w-8 h-8" />}
              title="Instant Payouts"
              description="Get your winnings in minutes, not days. Our fast withdrawal system processes payments 24/7."
            />
            <Feature
              icon={<Trophy className="w-8 h-8" />}
              title="Premium Games"
              description="Over 500 premium slots, table games, and live dealer experiences from top providers."
            />
            <Feature
              icon={<Users className="w-8 h-8" />}
              title="24/7 Support"
              description="Expert customer support available around the clock via live chat, email, and phone."
            />
            <Feature
              icon={<Star className="w-8 h-8" />}
              title="VIP Rewards"
              description="Exclusive bonuses, personal account managers, and luxury rewards for our VIP members."
            />
            <Feature
              icon={<Crown className="w-8 h-8" />}
              title="Royal Treatment"
              description="Experience gaming like royalty with our premium interface and exclusive member benefits."
            />
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-white mb-16">
            Featured <span className="text-yellow-400">Games</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GameCard name="Mega Fortune" category="Progressive Slots" jackpot="$2.4M" />
            <GameCard name="Royal Blackjack" category="Table Games" />
            <GameCard name="Lightning Roulette" category="Live Casino" />
            <GameCard name="Starburst" category="Video Slots" />
            <GameCard name="Baccarat Pro" category="Table Games" />
            <GameCard name="Book of Ra" category="Adventure Slots" />
            <GameCard name="Live Poker" category="Live Casino" />
            <GameCard name="Divine Fortune" category="Progressive Slots" jackpot="$890K" />
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section id="promotions" className="py-20 bg-gradient-to-r from-yellow-900/20 to-yellow-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Exclusive <span className="text-yellow-400">Promotions</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-8 rounded-xl text-black">
              <h3 className="text-2xl font-bold mb-4">Welcome Bonus</h3>
              <p className="text-4xl font-bold mb-2">$1000</p>
              <p className="mb-4">+ 100 Free Spins</p>
              <button className="bg-black text-yellow-400 px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                Claim Now
              </button>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-yellow-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">Weekly Cashback</h3>
              <p className="text-4xl font-bold text-yellow-400 mb-2">15%</p>
              <p className="text-gray-300 mb-4">Every Monday</p>
              <button className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors">
                Learn More
              </button>
            </div>
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-xl border border-yellow-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">VIP Program</h3>
              <p className="text-4xl font-bold text-yellow-400 mb-2">Exclusive</p>
              <p className="text-gray-300 mb-4">Rewards & Perks</p>
              <button className="bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors">
                Join VIP
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-6 h-6 text-yellow-400" />
                <span className="text-xl font-bold text-white">Royal Ace Casino</span>
              </div>
              <p className="text-gray-400">The ultimate online casino experience with premium games and royal treatment.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Games</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Slots</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Table Games</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Live Casino</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Jackpots</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Live Chat</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Responsible Gaming</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Licensing</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Royal Ace Casino. All rights reserved. Licensed and regulated.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}