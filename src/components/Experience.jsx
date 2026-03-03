import React from 'react'
import { motion } from 'framer-motion'
import { FaBriefcase, FaCalendar } from 'react-icons/fa'

const Experience = () => {
  const experiences = [
    {
      title: 'Lead UI/UX Engineer',
      client: 'ODOT(OHIO Department of Transport) ',
      period: 'Nov-2024 - Present',
      description: [
        'Redesign the Old PDP application and convert to Single Page Application using Angular 20, Node.js',
        'Implemented state management solutions using Redux, improving performance by 40%',
        'Designed responsive component libraries with reusable UI components, ensuring consistency across web',
        'Implementing the Kendo UI components and plugins like Kendo Window, Kendo popups, Kendo Menu wherever it is required',
        'Hands-on experience in using Reusable components, directives, services, Forms, Events, Keys, & Routing',
        'Established comprehensive design systems in Figma with typography scales, color palettes, and spacing guidelines aligned with brand standards',
        'Provide technical leadership to coworkers throughout coding and project progression',
        'Ensured ADA compliance and WCAG standards across all applications, delivering accessible user experiences for diverse user needs',
        'Predominantly working on UI web applications using Angular, HTML5, CSS3, JavaScript, XML, JQuery, JSON, and Restful API'
      ],
      technologies: ['Angular 20', 'TypeScript', 'NgRx', 'RxJS', 'Redux','Kendo UI', 'HTML5', 'CSS3']
    },
    {
      title: 'Lead Frontend Developer',
      client: 'VAMS, Deloitte',
      period: 'Aug-2023 - Oct-2024',
      description: [
        'Developing Single Page Application using JSX, ReactJS, Node.js',
        'Design and develop server-side applications using Node.js framework, including API endpoints, data processing, and database interactions.',
        'Creating React.JS/Redux front-end UI for faster compilation and developing reusable components with well-defined interfaces and java spring applications for backend.',
        'Good Understanding of RESTful APIs/GraphQL, HTML/CSS, ES6 (variables and scoping, array methods), code versioning tools like GIT, SVN',
        'Hands-on experience in using ReactJS components, Forms, Events, Keys, Router, Animations and Redux concept',
        'Participate in code reviews, providing constructive feedback to peers and mentoring junior developers',

      ],
      technologies: ['ReactJs', 'TypeScript', 'REST APIs/GraphQL', 'Bootstrap', 'React Material', 'HTML5', 'CSS3']
    },
    {
      title: 'Senior Lead Web Developer',
      client: 'Optum, UHG',
      period: 'Dec-2021 - Jul-2023',
      description: [
        'Experience applying the latest development approaches including MVC in the browser, SPA developing, event-driven  applications using ReactJS, Node.js, TypeScript, JavaScript, HTML5, CSS3, Bootstrap, Jasmine, Karma, AWS, AWS-S3 bucket & AWS Lambda, Kibana.',
        'Design reusable User Interface components in ReactJs with Typescript & ES6 features',
        'Implemented cross-browser compatible solutions',
        'Responsible for creating Unit Test cases using Jest and React Test Renderer and make sure that all tests coverage is more than 85%',
        'Creating React.JS/Redux front-end UI for faster compilation and developing reusable components with well-defined interfaces and java spring applications for backend.'
      ],
      technologies: ['ReactJs','HTML5', 'CSS3', 'TypeScript', 'Jest']
    },
    {
      title: 'UI Lead Developer',
      client: 'US Bank',
      period: 'Jul-2019 - Dec-2021',
      description: [
        
        'Design reusable User Interface components in ReactJs with Typescript & ES6 features',
        'Creating test cases using Jasmine & Karma for code test coverage',
        'Experience applying the latest development approaches including MVC in the browser, SPA developing, event-driven applications using Angular 12, ReactJS, NodeJS, JavaScript, typescript, JSON, HTML5, CSS3, Bootstrap, Angular cli, Protractor.',
        'Complete the stories on time by Developing, Unit Testing, writing Automation test cases using Protractor',
        'Led migration of Angular Common Transactions Application to ReactJS, improving performance and maintainability while ensuring seamless user experience',
        'Utilized Redux store to maintain application state, enabling predictable state management and improved debugging capabilities'
      ],
      technologies: ['Angular','ReactJs','HTML5', 'CSS3', 'TypeScript', 'Jasmine/Karma', 'Redux']
    },
    {
      title: 'UI Lead Developer',
      client: 'Omnicare a CVS health company',
      period: 'Mar-2018 - Jul-2019',
      description: [
        
        'Experience applying the latest development approaches including MVC in the browser, SPA developing, event-driven applications using Angular 12, Typescript, JSON, HTML5, CSS3, Bootstrap, Angular cli',
        'Worked on 2 applications on Agile based development cycle with a bi-weekly release schedule. Also involved in the complete SDLC life cycle – Designing, Coding, Testing and Debugging.',
        'Worked closely with the Business Analysts and Product team in understanding the technical requirements of each project and prepared the use cases for different functionality and designs',
        'Complete the stories on time by Developing, Unit Testing, writing Automation test cases using Protractor',
        'Worked with the QA team on fixing the reported bugs/defects and checking cross platform compatibility.'
      ],
      technologies: ['Angular','HTML5', 'CSS3', 'TypeScript', 'Angular UI Material',]
    },
    {
      title: 'Sr UI Developer',
      client: 'Nomura Securities',
      period: 'Jan-2017 - Mar-2018',
      description: [
        
        'Experience applying the latest development approaches including MVC in the browser, SPA developing using Angular 4.0, JavaScript, typescript, JSON, HTML5, CSS3, Bootstrap, Angular cli, Primeng Faces UI, Angular material',
        'Created optimized web application interfaces using HTML5, CSS3, Angular Material & Primeng Face UI',
        'Designed table-less layouts using CSS and appropriate HTML tags as per W3C standards.',
        'Provided the UI design and suggestions for the application to be developed.',
        'Conducting Working sessions with Offshore resources if they have any impediments with the task to complete them on time',
        'Coordinating with offshore for the daily tasks and bugs to complete on time',
      ],
      technologies: ['Angular','HTML5', 'CSS3', 'TypeScript', 'Angular UI Material','PrimeNg Face']
    },
    {
      title: 'UI Developer',
      client: 'Scripps Networks Interactive',
      period: 'Apr-2015 - Dec-2016',
      description: [
        
        'Experience applying the latest development approaches including MVC in the browser, SPA developing, event-driven  applications using Angularjs, JavaScript, JQuery, AJAX, Lodash, JSON, HTML5, CSS3, Bootstrap, Kendo Grid UI, Gulp task',
        'Worked on 3 applications on Agile based development cycle with a bi-weekly release schedule. Also involved in the complete SDLC life cycle – Designing, Coding, Testing, and Debugging',
        'Written code coverage and test cases using Karma & Jasmine',
        'Designing templates based on the requirements using CSS, JavaScript and LESS',
      ],
      technologies: ['AngularJs','HTML5', 'CSS3', 'JavaScript','JQuery','Bootstrap', 'Kendo UI']
    }
  ]

  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">Work Experience</h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/30 hidden md:block" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-dark hidden md:block" />

                  <div className="md:ml-20 card">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          <FaBriefcase />
                          <span>{exp.client}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                        <FaCalendar />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-300 flex items-start">
                          <span className="text-primary mr-2">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience
