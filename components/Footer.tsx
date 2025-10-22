'use client';

import { motion } from 'framer-motion';
import { FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { HiMail, HiPhone } from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Web Development',
    'App Development',
    'Cloud Solutions',
    'Database Management',
    'IT Support',
    'Network Solutions',
  ];

  const socialLinks = [
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/company/ricore-technologies', label: 'LinkedIn' },
  { icon: FaInstagram, href: 'https://www.instagram.com/ricoretech', label: 'Instagram' },
  ];

  return (
    <footer className="bg-dark-lighter border-t border-electric-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold font-display gradient-text mb-4">
              Ri<span className="text-electric-blue">Core</span>
            </h3>
            <p className="text-silver-dark mb-4">
              Powering innovation at the core. Complete IT and digital solutions for modern businesses.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-silver-dark">
                <HiMail className="mr-2 text-electric-blue" />
                <span>info@ricore.tech</span>
              </div>
              <div className="flex items-center text-silver-dark">
                <HiPhone className="mr-2 text-electric-blue" />
                <span>0247114256</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-silver-dark hover:text-electric-blue transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-silver-dark">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
            <p className="text-silver-dark mb-4">
              Follow us on social media to stay updated with our latest projects and innovations.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-dark-card flex items-center justify-center text-silver-light hover:text-electric-blue hover:bg-electric-blue/10 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-electric-blue/20"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-silver-dark text-sm mb-4 md:mb-0">
              © {currentYear} RiCore Technologies. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy-policy" className="text-silver-dark hover:text-electric-blue transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-silver-dark hover:text-electric-blue transition-colors">
                Terms of Service
              </a>
              <a href="/cookie-policy" className="text-silver-dark hover:text-electric-blue transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
