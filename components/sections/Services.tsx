'use client';

import { motion } from 'framer-motion';
import { FaCode, FaMobileAlt, FaDatabase, FaCloud, FaNetworkWired, FaRobot } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: FaCode,
      title: 'Web & App Development',
      description: 'Custom web applications and mobile apps built with cutting-edge technologies. From concept to deployment, we create scalable, user-friendly solutions.',
      features: ['React & Next.js', 'Native & Cross-platform', 'Progressive Web Apps', 'E-commerce Solutions'],
    },
    {
      icon: FaDatabase,
      title: 'Database & Cloud Solutions',
      description: 'Robust database architectures and cloud infrastructure designed for performance, security, and scalability at any scale.',
      features: ['SQL & NoSQL Databases', 'Cloud Migration', 'Data Analytics', 'Backup & Recovery'],
    },
    {
      icon: FaNetworkWired,
      title: 'Networking & Cable Management',
      description: 'Professional network design and structured cabling installations for reliable, high-performance connectivity.',
      features: ['Network Architecture', 'Structured Cabling', 'Fiber Optics', 'Security Systems'],
    },
    {
      icon: FaCloud,
      title: 'IT Support & Consultancy',
      description: 'Comprehensive IT support and strategic consulting to keep your business running smoothly and efficiently.',
      features: ['24/7 Technical Support', 'IT Strategy', 'System Maintenance', 'Security Audits'],
    },
    {
      icon: FaRobot,
      title: 'Automation & AI Integrations',
      description: 'Intelligent automation and AI-powered solutions to streamline operations and unlock new possibilities.',
      features: ['Process Automation', 'Machine Learning', 'Chatbots & AI', 'Predictive Analytics'],
    },
    {
      icon: FaMobileAlt,
      title: 'Digital Transformation',
      description: 'End-to-end digital transformation services to modernize your business and stay ahead of the competition.',
      features: ['Legacy Modernization', 'DevOps & CI/CD', 'API Development', 'Integration Services'],
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-silver-dark max-w-3xl mx-auto">
            Comprehensive IT solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 0 30px rgba(0, 212, 255, 0.3)",
                transition: { duration: 0.3 } 
              }}
              className="bg-dark-card rounded-2xl p-8 border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300 group"
            >
              {/* Icon */}
              <motion.div
                className="w-16 h-16 rounded-full bg-electric-blue/10 flex items-center justify-center mb-6 group-hover:bg-electric-blue/20 transition-colors duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <service.icon className="text-3xl text-electric-blue" />
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-electric-blue transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-silver-dark mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-silver-light text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-electric-blue mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-xl text-silver-dark mb-6">
            Ready to transform your business with our solutions?
          </p>
          <motion.button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary text-lg px-10 py-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Talk
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
