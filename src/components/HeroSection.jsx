import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const HeroSection = ({ title, subtitle, ctaText, ctaLink, imageSrc }) => {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 md:py-32">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 text-center md:text-left mb-10 md:mb-0"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            {title}
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            {subtitle}
          </p>
          {ctaText && ctaLink && (
            <Link
              to={ctaLink}
              className="inline-block bg-accent text-white text-lg font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              {ctaText}
            </Link>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 flex justify-center"
        >
          {imageSrc && (
            <img
              src={imageSrc}
              alt="Hero Illustration"
              className="max-w-full h-auto md:max-w-md lg:max-w-lg"
            />
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection