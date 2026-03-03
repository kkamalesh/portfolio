import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaReact, 
  FaAngular, 
  FaJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaGitAlt, 
  FaNpm,
  FaSass,
  FaAws,
  FaRobot
} from 'react-icons/fa'
import { 
  SiTypescript, 
  SiTailwindcss, 
  SiRedux, 
  SiVite,
  SiWebpack,
  SiJest,
  SiCypress,
  SiNodedotjs,
  SiJasmine,
  SiGithubcopilot,
  SiOpenai
} from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Frameworks',
      skills: [
        { name: 'Angular', icon: FaAngular, level: 95 },
        { name: 'React', icon: FaReact, level: 90 },
        { name: 'TypeScript', icon: SiTypescript, level: 92 },
        { name: 'JavaScript', icon: FaJs, level: 95 },
        { name: 'NodeJs', icon: SiNodedotjs, level: 95 },
      ]
    },
    {
      title: 'Styling & UI',
      skills: [
        { name: 'CSS3', icon: FaCss3Alt, level: 90 },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 88 },
        { name: 'Sass/SCSS', icon: FaSass, level: 85 },
        { name: 'HTML5', icon: FaHtml5, level: 95 },
      ]
    },
    {
      title: 'State Management & Build Tools',
      skills: [
        { name: 'Redux', icon: SiRedux, level: 85 },
        { name: 'Vite', icon: SiVite, level: 82 },
        { name: 'Webpack', icon: SiWebpack, level: 80 },
        { name: 'NPM', icon: FaNpm, level: 90 },
      ]
    },
    {
      title: 'Testing & Version Control',
      skills: [
        { name: 'Git', icon: FaGitAlt, level: 90 },
        { name: 'Jest', icon: SiJest, level: 82 },
        { name: 'Jasmine/Karma', icon: SiJasmine, level: 90 },
        { name: 'Cypress', icon: SiCypress, level: 78 },
      ]
    },
    {
      title: 'Cloud Services',
      skills: [
        { name: 'AWS', icon: FaAws, level: 85 },
        { name: 'Microsoft Azure', icon: VscAzure, level: 82 },
      ]
    },
    {
      title: 'AI Tools',
      skills: [
        { name: 'GitHub Copilot', icon: SiGithubcopilot, level: 88 },
        { name: 'ChatGPT/OpenAI', icon: SiOpenai, level: 85 },
        { name: 'AI-Assisted Dev', icon: FaRobot, level: 85 },
      ]
    }
  ]

  return (
    <section id="skills" className="section-container bg-dark-light/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <h3 className="text-xl font-semibold mb-6 text-primary">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Icon className="text-2xl text-primary" />
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          viewport={{ once: true }}
                          className="bg-primary h-2 rounded-full"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
