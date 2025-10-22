'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'Modern e-commerce solution with real-time inventory and payment integration',
      image: '🛒',
      technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
      color: 'from-blue-500 to-purple-500',
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      category: 'app',
      description: 'Comprehensive patient management and telemedicine platform',
      image: '🏥',
      technologies: ['React Native', 'Firebase', 'WebRTC'],
      color: 'from-green-500 to-teal-500',
    },
    {
      id: 3,
      title: 'Cloud Infrastructure Migration',
      category: 'cloud',
      description: 'Enterprise-scale cloud migration with 99.99% uptime',
      image: '☁️',
      technologies: ['AWS', 'Kubernetes', 'Terraform'],
      color: 'from-orange-500 to-red-500',
    },
    {
      id: 4,
      title: 'AI-Powered Analytics Dashboard',
      category: 'ai',
      description: 'Real-time analytics with machine learning predictions',
      image: '📊',
      technologies: ['Python', 'TensorFlow', 'React'],
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 5,
      title: 'Smart Office Network',
      category: 'network',
      description: 'Complete network infrastructure for 500+ employee office',
      image: '🌐',
      technologies: ['Cisco', 'Fiber Optics', 'Security'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: 6,
      title: 'Fintech Mobile App',
      category: 'app',
      description: 'Secure banking and investment platform for mobile',
      image: '💰',
      technologies: ['Flutter', 'Blockchain', 'Node.js'],
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Apps' },
    { id: 'app', name: 'Mobile Apps' },
    { id: 'cloud', name: 'Cloud' },
    { id: 'ai', name: 'AI/ML' },
    { id: 'network', name: 'Network' },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 bg-dark-lighter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-silver-dark max-w-3xl mx-auto">
            Showcasing our latest projects and success stories
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === category.id
                  ? 'bg-electric-gradient text-white shadow-lg shadow-electric-blue/30'
                  : 'bg-dark-card text-silver-light border border-electric-blue/20 hover:border-electric-blue/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="bg-dark-card rounded-2xl overflow-hidden border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300 group"
              >
                {/* Project Image/Icon */}
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-8xl relative overflow-hidden`}>
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.image}
                  </motion.div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-electric-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-silver-dark mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-electric-blue/10 text-electric-blue text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
