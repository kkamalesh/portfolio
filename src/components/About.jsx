import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="card">
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              With over 17 years of combined experience in Enterprise Software Implementation and 
              Application Integration, I specialize in building scalable, high-performance web 
              applications using modern frameworks like ReactJS, React Native, Angular, Vue.js, 
              and full-stack technologies including NodeJS and Microservices.
            </p>
            
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I bring 11+ years of expertise in front-end technologies including TypeScript, JavaScript, jQuery, 
              HTML5, Bootstrap, and CSS3, along with experience in testing frameworks like Jasmine/Karma, Jest, Cypress & Protractor 
              for Angular. Additionally, I have 7 years of hands-on experience in Mainframe Technology including 
              COBOL, JCL, DB2, CICS, IMSDB/DC, and VSAM.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Throughout my career, I've participated in the complete software development life cycle 
              using Agile methodologies, covering component design, prototyping, development, deployment, 
              testing, and maintenance. As a Certified Scrum Master (CSM), I'm skilled in facilitating 
              Agile practices and driving team collaboration to deliver exceptional user experiences 
              that drive business value.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary mb-2">17+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary mb-2">20+</div>
              <div className="text-gray-400">Projects Delivered</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-gray-400">Technologies</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
