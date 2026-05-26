import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
          
          {/* Left Content */}
          <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="max-w-2xl mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl text-gray-900">
              Payments tool for software companies
            </h1>
            <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl">
              From checkout to global sales tax compliance, companies around 
              the world use us to simplify their payment stack.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-5 py-3 mr-3 text-base font-medium text-white bg-orange-700 rounded-lg hover:bg-orange-800 focus:ring-4 focus:ring-orange-300"
            >
              Get started
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100"
            >
              Learn more
            </Link>
          </div>

          {/* Right Image */}
          <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
            <img
              src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/hero/phone-mockup.png"
              alt="hero"
            />
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Why choose us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast</h3>
              <p className="text-gray-500">Lightning fast performance for all your needs.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure</h3>
              <p className="text-gray-500">Your data is always safe and encrypted.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Affordable</h3>
              <p className="text-gray-500">Best pricing plans for every budget.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}
 