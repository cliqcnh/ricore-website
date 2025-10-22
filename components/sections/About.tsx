'use client';

import { motion } from 'framer-motion';
import { FaRocket, FaEye, FaUsers } from 'react-icons/fa';

const About = () => {
  const values = [
    {
      icon: FaRocket,
      title: 'Our Mission',
      description: 'To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation in the digital age.',
    },
    {
      icon: FaEye,
      title: 'Our Vision',
      description: 'To be the leading technology partner globally, recognized for excellence, innovation, and transformative digital solutions.',
    },
    {
      icon: FaUsers,
      title: 'Our Values',
      description: 'Innovation, integrity, excellence, and client success are at the core of everything we do.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-dark-lighter">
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
            About <span className="gradient-text">RiCore</span>
          </h2>
          <p className="text-xl text-silver-dark max-w-3xl mx-auto">
            Building the future of technology, one solution at a time
          </p>
        </motion.div>

        {/* Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="bg-dark-card rounded-2xl p-8 md:p-12 border border-electric-blue/20 card-glow">
            <h3 className="text-3xl font-bold mb-6 text-white">Our Story</h3>
            <p className="text-silver-dark text-lg leading-relaxed mb-4">
              RiCore Technologies emerged from a simple yet powerful idea: 
              to provide businesses with comprehensive, cutting-edge IT solutions that truly 
              make a difference. What started as a small team of passionate developers has 
              grown into a full-service technology powerhouse.
            </p>
            <p className="text-silver-dark text-lg leading-relaxed">
              Today, we serve clients across multiple industries, delivering everything from 
              custom software and web applications to enterprise cloud solutions and complete 
              network infrastructure. Our commitment to innovation, quality, and client success 
              has made us a trusted partner for businesses looking to thrive in the digital era.
            </p>
          </div>
        </motion.div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-dark-card rounded-2xl p-8 border border-electric-blue/20 hover:border-electric-blue/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-electric-blue/10 flex items-center justify-center mb-6">
                <value.icon className="text-3xl text-electric-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">{value.title}</h3>
              <p className="text-silver-dark leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
