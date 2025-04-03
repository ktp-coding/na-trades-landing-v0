import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BarChart2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="container mx-auto flex h-20 items-center justify-between px-4 z-10">
        <div className="flex items-center gap-2">
          <Image
            src="/na-logo.png"
            alt="NA TRADES Logo"
            width={40}
            height={40}
            className="rounded-full bg-white/10 p-1"
          />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
            NA TRADES
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#methodology" className="text-sm text-gray-300 hover:text-white transition-colors">
            Methodology
          </Link>
          <Link href="#models" className="text-sm text-gray-300 hover:text-white transition-colors">
            Models
          </Link>
          <Link href="#testimonials" className="text-sm text-gray-300 hover:text-white transition-colors">
            Testimonials
          </Link>
          <Link href="#pricing" className="text-sm text-gray-300 hover:text-white transition-colors">
            Pricing
          </Link>
        </nav>
        <Button
          variant="outline"
          className="border-gray-400 text-white hover:bg-white hover:text-gray-900 transition-all duration-300"
        >
          Join Now
        </Button>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 opacity-80"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex justify-center gap-4 md:gap-8 mb-8">
              <div className="transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/fibonacci-spiral.png"
                  alt="Fibonacci Spiral"
                  width={120}
                  height={120}
                  className="rounded-full bg-gradient-to-br from-white to-gray-200 p-1 shadow-lg"
                />
              </div>
              <div className="transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/ict-logo.png"
                  alt="ICT Pattern"
                  width={120}
                  height={120}
                  className="rounded-full shadow-lg"
                />
              </div>
              <div className="transform hover:scale-105 transition-transform duration-300">
                <Image
                  src="/na-logo.png"
                  alt="NA TRADES Logo"
                  width={120}
                  height={120}
                  className="rounded-full bg-gradient-to-br from-gray-100 to-white p-1 shadow-lg"
                />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Master the Markets with <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                Mathematical Precision
              </span>
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10">
              Combine the power of ICT, Quarterly Theory, and AMD Models to identify high-probability trading
              opportunities with precision and confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-white to-gray-200 text-gray-900 hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg"
              >
                Start Trading Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 text-white hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg"
              >
                Learn Our Methodology
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Our Trading Methodology
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300">
              A harmonious blend of institutional knowledge, cyclical patterns, and mathematical models
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex justify-center">
                  <Image src="/ict-logo.png" alt="ICT Logo" width={60} height={60} className="rounded-full shadow-lg" />
                </div>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  ICT Concepts
                </CardTitle>
                <CardDescription className="text-center text-gray-400">Inner Circle Trader methodology</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Order Flow Analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Market Structure</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Liquidity Concepts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Smart Money Concepts</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Link href="#" className="text-sm text-white hover:underline inline-flex items-center">
                  Learn more about ICT <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex justify-center">
                  <Image
                    src="/fibonacci-spiral.png"
                    alt="Fibonacci Spiral"
                    width={60}
                    height={60}
                    className="rounded-full bg-gradient-to-br from-white to-gray-200 p-1 shadow-lg"
                  />
                </div>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Quarterly Theory
                </CardTitle>
                <CardDescription className="text-center text-gray-400">Time-based cyclical analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Quarterly Market Cycles</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Seasonal Patterns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Time-Based Entries</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Cyclical Price Action</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Link href="#" className="text-sm text-white hover:underline inline-flex items-center">
                  Learn more about Quarterly Theory <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="mb-4 flex justify-center">
                  <div className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-white to-gray-200 flex items-center justify-center shadow-lg">
                    <BarChart2 className="h-8 w-8 text-gray-900" />
                  </div>
                </div>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  AMD Models
                </CardTitle>
                <CardDescription className="text-center text-gray-400">Advanced Market Dynamics</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Fibonacci Sequences</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Golden Ratio Applications</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Harmonic Patterns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Mathematical Price Projections</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Link href="#" className="text-sm text-white hover:underline inline-flex items-center">
                  Learn more about AMD Models <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section id="models" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Trading Models
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300">
              Our proprietary trading models combine multiple methodologies for high-probability setups
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex flex-col items-center bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative w-full aspect-square max-w-md mb-8">
                <Image
                  src="/ict-logo.png"
                  alt="ICT Trading Model"
                  width={400}
                  height={400}
                  className="rounded-full border-4 border-white shadow-2xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                ICT Order Block Model
              </h3>
              <p className="text-center text-gray-300 mb-6">
                Combining ICT order blocks with Fibonacci retracement levels to identify optimal entry points with
                precise risk management.
              </p>
              <Button
                variant="outline"
                className="border-gray-400 text-white hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg"
              >
                View Model Details
              </Button>
            </div>

            <div className="flex flex-col items-center bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative w-full aspect-square max-w-md mb-8">
                <Image
                  src="/fibonacci-spiral.png"
                  alt="Quarterly Cycle Model"
                  width={400}
                  height={400}
                  className="rounded-full border-4 border-white bg-gradient-to-br from-white to-gray-200 p-2 shadow-2xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                Quarterly Cycle Model
              </h3>
              <p className="text-center text-gray-300 mb-6">
                Leveraging quarterly market cycles with Fibonacci sequences to anticipate major market turning points
                with mathematical precision.
              </p>
              <Button
                variant="outline"
                className="border-gray-400 text-white hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg"
              >
                View Model Details
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Proven Results
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300">
              Our methodology has been tested across multiple market conditions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <p className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                87%
              </p>
              <p className="text-gray-300">Win Rate</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <p className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                3:1
              </p>
              <p className="text-gray-300">Average Risk/Reward</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <p className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                1,200+
              </p>
              <p className="text-gray-300">Successful Traders</p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <p className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                24/7
              </p>
              <p className="text-gray-300">Trading Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Trader Testimonials
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300">
              Hear from traders who have transformed their trading with our methodology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 mr-4 shadow-md"></div>
                  <div>
                    <p className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                      Alex T.
                    </p>
                    <p className="text-sm text-gray-400">Forex Trader</p>
                  </div>
                </div>
                <p className="text-gray-300">
                  "The ICT concepts combined with Quarterly Theory gave me a completely new perspective on the markets.
                  My win rate has increased from 45% to over 80% in just three months."
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 mr-4 shadow-md"></div>
                  <div>
                    <p className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                      Sarah K.
                    </p>
                    <p className="text-sm text-gray-400">Crypto Trader</p>
                  </div>
                </div>
                <p className="text-gray-300">
                  "The AMD Models have been a game-changer for my crypto trading. The mathematical precision helps me
                  identify key levels that most traders miss completely."
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 mr-4 shadow-md"></div>
                  <div>
                    <p className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                      Michael R.
                    </p>
                    <p className="text-sm text-gray-400">Stock Trader</p>
                  </div>
                </div>
                <p className="text-gray-300">
                  "I've been trading for 15 years and never found a methodology as comprehensive as this. The
                  combination of these three approaches creates a powerful edge in any market."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Join Our Trading Community
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300">Select the membership that fits your trading journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Basic
                </CardTitle>
                <CardDescription className="text-center text-gray-400">For beginning traders</CardDescription>
                <p className="text-3xl font-bold mt-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  $97<span className="text-sm font-normal text-gray-400">/month</span>
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>ICT Fundamentals Course</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Weekly Market Analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Community Forum Access</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-white to-gray-200 text-gray-900 hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg">
                  Get Started
                </Button>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative">
              <div className="absolute -top-4 left-0 right-0 flex justify-center">
                <span className="bg-gradient-to-r from-white to-gray-200 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Advanced
                </CardTitle>
                <CardDescription className="text-center text-gray-400">For serious traders</CardDescription>
                <p className="text-3xl font-bold mt-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  $197<span className="text-sm font-normal text-gray-400">/month</span>
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Everything in Basic</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Quarterly Theory Course</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Daily Trade Setups</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Live Weekly Webinars</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-white to-gray-200 text-gray-900 hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg">
                  Get Started
                </Button>
              </CardFooter>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="text-center text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  Professional
                </CardTitle>
                <CardDescription className="text-center text-gray-400">For elite traders</CardDescription>
                <p className="text-3xl font-bold mt-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                  $397<span className="text-sm font-normal text-gray-400">/month</span>
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Everything in Advanced</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>AMD Models Course</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>1-on-1 Coaching Sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <span>Proprietary Indicators</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-white to-gray-200 text-gray-900 hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg">
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 text-center shadow-2xl border border-gray-700">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join over 1,200 traders who have already discovered the power of combining ICT, Quarterly Theory, and AMD
              Models.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-white to-gray-200 text-gray-900 hover:from-gray-200 hover:to-white transition-all duration-300 shadow-lg"
              >
                Start Your Journey Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-400 text-white hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg"
              >
                Schedule a Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-800 to-gray-900 py-12 relative">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1600')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Image
                src="/na-logo.png"
                alt="NA TRADES Logo"
                width={40}
                height={40}
                className="rounded-full bg-white/10 p-1"
              />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                NA TRADES
              </span>
            </div>
            <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
              <Link href="#methodology" className="text-sm text-gray-400 hover:text-white transition-colors">
                Methodology
              </Link>
              <Link href="#models" className="text-sm text-gray-400 hover:text-white transition-colors">
                Models
              </Link>
              <Link href="#testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">
                Testimonials
              </Link>
              <Link href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">
                Pricing
              </Link>
            </nav>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} NA TRADES. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

