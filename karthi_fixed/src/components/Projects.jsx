import React, { useState } from 'react';

const projects = [
  {
    id: '01',
    title: 'Banking Management System',
    tag: 'Java · MySQL',
    color: '#ff2a2a',
    emoji: '🏦',
    description:
      'A full-featured Banking Management System to handle customer accounts, transactions, deposits, withdrawals, and balance tracking — built with efficient data handling and secure operations.',
    tech: ['Java', 'MySQL', 'OOP', 'JDBC'],
    highlights: [
      'Customer account creation & management',
      'Deposit, withdrawal & fund transfer',
      'Balance inquiry & transaction history',
      'Secure data handling & validation',
    ],
  },
  {
    id: '02',
    title: 'ShopAI India',
    tag: 'AI · E-Commerce',
    color: '#111111',
    emoji: '🛒',
    description:
      'An AI-powered e-commerce platform with product management, cart, order processing, secure authentication, and intelligent user assistance features to enhance the online shopping experience.',
    tech: ['Java', 'React', 'MySQL', 'AI/ML', 'REST API'],
    highlights: [
      'AI-powered product recommendations',
      'Secure user authentication & sessions',
      'Cart & real-time order processing',
      'Intelligent shopping assistant chatbot',
    ],
  },
];

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div
      data-aos={isEven ? 'fade-right' : 'fade-left'}
      data-aos-delay={index * 150}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-[2rem] overflow-hidden transition-all duration-500 cursor-default ${
        hovered ? 'shadow-[0_30px_60px_rgba(0,0,0,0.2)] scale-[1.01]' : 'shadow-[0_10px_30px_rgba(0,0,0,0.08)]'
      }`}
      style={{ background: hovered ? project.color : '#f9f9f9' }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-8 pt-8 pb-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-4xl">{project.emoji}</span>
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${hovered ? 'text-white/60' : 'text-gray-400'}`}>
              {project.tag}
            </p>
            <h3 className={`text-xl md:text-2xl font-black transition-colors duration-300 ${hovered ? 'text-white' : 'text-gray-900'}`}>
              {project.title}
            </h3>
          </div>
        </div>
        <span className={`text-5xl font-black opacity-10 font-serif italic transition-colors duration-300 ${hovered ? 'text-white' : 'text-gray-800'}`}>
          {project.id}
        </span>
      </div>

      {/* Body */}
      <div className="px-8 pb-8">
        <p className={`text-sm md:text-base leading-relaxed mb-6 transition-colors duration-300 ${hovered ? 'text-white/90' : 'text-gray-600'}`}>
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mb-6 space-y-2">
          {project.highlights.map((h, i) => (
            <li key={i} className={`flex items-start gap-2 text-sm font-medium transition-colors duration-300 ${hovered ? 'text-white/80' : 'text-gray-500'}`}>
              <span className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 transition-colors duration-300 ${hovered ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>✓</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech Stack pills */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition-all duration-300 ${
                hovered
                  ? 'border-white/30 bg-white/10 text-white'
                  : 'border-gray-200 bg-white text-gray-700'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-white py-24 px-6 md:px-12 w-full font-sans">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div data-aos="fade-up" className="mb-16">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            My Projects
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight tracking-tight mb-4">
            Things I've <br />
            <span className="text-[#ff2a2a]">built.</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-md font-medium leading-relaxed">
            Real-world applications built with Java, MySQL, and modern web technologies.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
