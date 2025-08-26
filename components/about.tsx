"use client"

import { motion } from 'framer-motion'
import { User, MapPin, Calendar, Mail, Phone, Globe } from 'lucide-react'

export function About() {
  const personalInfo = [
    { icon: User, label: 'Name', value: 'Your Full Name' },
    { icon: MapPin, label: 'Location', value: 'Your City, Country' },
    { icon: Calendar, label: 'Experience', value: '5+ Years' },
    { icon: Mail, label: 'Email', value: 'your.email@example.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: Globe, label: 'Website', value: 'yourwebsite.com' },
  ]

  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Full-Stack Developer',
      company: 'Tech Company Inc.',
      description: 'Leading development of scalable web applications using modern technologies.'
    },
    {
      year: '2021 - 2023',
      title: 'Full-Stack Developer',
      company: 'Startup XYZ',
      description: 'Built and maintained multiple client projects with React, Node.js, and PostgreSQL.'
    },
    {
      year: '2019 - 2021',
      title: 'Frontend Developer',
      company: 'Digital Agency',
      description: 'Created responsive and interactive user interfaces for various client projects.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            I'm a passionate developer who loves creating innovative solutions and pushing the boundaries of what's possible on the web.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Personal Information
            </h3>
            <div className="space-y-4">
              {personalInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-white dark:bg-dark-300 rounded-lg shadow-sm">
                  <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                    <info.icon size={20} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{info.label}</p>
                    <p className="text-gray-800 dark:text-gray-200">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              My Story
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                I'm a dedicated full-stack developer with over 5 years of experience building modern web applications. 
                My journey in tech started with a curiosity about how things work on the internet, which evolved into 
                a passion for creating digital experiences that users love.
              </p>
              <p>
                I specialize in React, Node.js, TypeScript, and modern web technologies. I believe in writing clean, 
                maintainable code and staying up-to-date with the latest industry trends and best practices.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                or sharing knowledge with the developer community. I'm always excited to take on new challenges and 
                learn something new.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-800 dark:text-gray-200">
            Professional Experience
          </h3>
          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="relative pl-8 pb-8 border-l-2 border-primary-200 dark:border-primary-800 last:border-l-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-primary-500 rounded-full transform -translate-x-2"></div>
                <div className="bg-white dark:bg-dark-300 p-6 rounded-lg shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{exp.title}</h4>
                    <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">{exp.year}</span>
                  </div>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">{exp.company}</p>
                  <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
