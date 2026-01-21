"use client";

import React, { useState } from 'react';
import { Code, Palette, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const programmingSkills = [
    { name: 'JavaScript', level: 90 },
    { name: 'Java', level: 85 },
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 88 },
    { name: 'TypeScript', level: 87 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'C++', level: 80 },
  ];

  const designSkills = [
    { name: 'Canva', level: 85 },
    { name: 'Adobe Photoshop', level: 80 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob top-0 -left-4"></div>
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000 top-0 -right-4"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000 bottom-0 left-20"></div>
      </div>

      <div className="relative">
        {/* Header/Nav */}
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Portfolio</h1>
          <div className="flex gap-4">
            <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
            <a href="#skills" className="text-gray-300 hover:text-white transition">Skills</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="about" className="container mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Profile Image */}
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl shrink-0">
              <img 
                src="/haj.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Hero Text */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Hajirah</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Full-Stack Developer & Creative Designer
              </p>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl">
                Passionate about creating beautiful, functional web applications and stunning designs. 
                I blend technical expertise with creative vision to bring ideas to life.
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105">
                  View Projects
                </button>
                <button className="border-2 border-purple-500 text-white hover:bg-purple-500/20 px-8 py-3 rounded-lg font-semibold transition">
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="container mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Programming Skills */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-8 h-8 text-purple-400" />
                <h3 className="text-2xl font-bold text-white">Programming</h3>
              </div>
              
              <div className="space-y-4">
                {programmingSkills.map((skill) => (
                  <div 
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="group"
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                      <span className="text-purple-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: hoveredSkill === skill.name ? `${skill.level}%` : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Skills */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-8 h-8 text-pink-400" />
                <h3 className="text-2xl font-bold text-white">Design</h3>
              </div>
              
              <div className="space-y-4">
                {designSkills.map((skill) => (
                  <div 
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="group"
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                      <span className="text-pink-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-orange-500 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: hoveredSkill === skill.name ? `${skill.level}%` : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional design info */}
              <div className="mt-8 p-4 bg-pink-500/10 rounded-lg border border-pink-500/30">
                <p className="text-gray-300 text-sm">
                  Creating visually stunning designs and user experiences that captivate and engage audiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="container mx-auto px-6 py-20">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 shadow-xl border border-white/20 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white text-center mb-8">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Connect</span>
            </h2>
            
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a href="mailto:your.email@example.com" className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition transform hover:scale-105">
                <Mail className="w-5 h-5" />
                Email Me
              </a>
              <a href="#" className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition transform hover:scale-105">
                <Github className="w-5 h-5" />
                GitHub
              </a>
              <a href="#" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition transform hover:scale-105">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </div>

            <p className="text-gray-300 text-center">
              Open to freelance opportunities and exciting projects. Let's create something amazing together!
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 text-center text-gray-400">
          <p>&copy; 2026 Haj. All rights reserved.</p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}