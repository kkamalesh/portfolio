import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Frontend Developer
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8">
            11+ Years of Experience Building Modern Web Applications
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Specializing in Angular, ReactJs, VueJs and modern JavaScript frameworks. 
            Passionate about creating intuitive, performant user experiences.
          </p>
          
          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-gray-400 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/kamaleshkrishnan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-3xl text-gray-400 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="kamaleshkrishnan@gmail.com"
              className="text-3xl text-gray-400 hover:text-primary transition-colors"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Learn More
            </button>
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-lg font-medium border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200"
            >
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
