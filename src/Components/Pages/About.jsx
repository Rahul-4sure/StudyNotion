import { useState } from 'react';
import { Users, Target, Award, Globe, Heart, Lightbulb, Shield, Zap, Star, ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

export default function CreativeAboutPage() {
  const [activeValue, setActiveValue] = useState(0);

  const stats = [
    { number: '50K+', label: 'Happy Users', icon: Users },
    { number: '99.9%', label: 'Uptime', icon: Shield },
    { number: '24/7', label: 'Support', icon: Heart },
    { number: '150+', label: 'Countries', icon: Globe }
  ];

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We push boundaries and embrace cutting-edge technologies to deliver exceptional experiences.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Heart,
      title: 'User-Centric',
      description: 'Every decision we make is driven by our commitment to creating value for our users.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'We prioritize data security and maintain the highest standards of privacy protection.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'We deliver fast, reliable, and scalable solutions that exceed expectations.',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const team = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Visionary leader with 10+ years in tech innovation.',
      social: { twitter: '#', linkedin: '#', github: '#' }
    },
    {
      name: 'Sarah Chen',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'Full-stack expert passionate about scalable architecture.',
      social: { twitter: '#', linkedin: '#', github: '#' }
    },
    {
      name: 'Mike Rodriguez',
      role: 'Head of Design',
      image: '👨‍🎨',
      bio: 'Creative designer focused on user experience excellence.',
      social: { twitter: '#', linkedin: '#', github: '#' }
    },
    {
      name: 'Emma Wilson',
      role: 'Lead Developer',
      image: '👩‍🚀',
      bio: 'Code craftsperson building the future of digital experiences.',
      social: { twitter: '#', linkedin: '#', github: '#' }
    }
  ];

  const milestones = [
    { year: '2019', title: 'Company Founded', desc: 'Started with a vision to transform digital experiences' },
    { year: '2020', title: 'First Product Launch', desc: 'Released our flagship platform to early adopters' },
    { year: '2021', title: 'Series A Funding', desc: 'Raised $5M to accelerate growth and innovation' },
    { year: '2022', title: 'Global Expansion', desc: 'Expanded to serve customers across 50+ countries' },
    { year: '2023', title: 'AI Integration', desc: 'Launched AI-powered features and smart automation' },
    { year: '2024', title: 'Industry Leader', desc: 'Recognized as top innovator in our space' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-gray-600 rounded-full mix-blend-screen filter blur-xl opacity-10 animate-pulse"></div>
        <div className="absolute top-1/2 -right-4 w-96 h-96 bg-gray-500 rounded-full mix-blend-screen filter blur-xl opacity-10 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gray-700 rounded-full mix-blend-screen filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full mb-8 shadow-2xl border border-gray-600/30">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-gray-700" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
              About Us
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
              We're a passionate team of innovators, designers, and developers dedicated to creating 
              exceptional digital experiences that empower businesses and delight users worldwide.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="backdrop-blur-lg bg-black/30 rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <stat.icon className="w-8 h-8 text-gray-400" />
                  </div>
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Our Mission
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                  To democratize access to powerful digital tools and create technology that brings people together, 
                  solves real problems, and makes the world a better place for everyone.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full"></div>
                    <span className="text-gray-300">Empowering businesses of all sizes</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full"></div>
                    <span className="text-gray-300">Building inclusive and accessible solutions</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full"></div>
                    <span className="text-gray-300">Fostering innovation and creativity</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="backdrop-blur-lg bg-black/30 rounded-3xl p-12 border border-gray-700/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-gray-600/20 rounded-3xl"></div>
                  <div className="relative z-10 text-center">
                    <Lightbulb className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold mb-4 text-white">Innovation Driven</h3>
                    <p className="text-gray-400">
                      We believe in the power of creative thinking and cutting-edge technology to solve tomorrow's challenges today.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Our Values
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                These core principles guide everything we do and shape the culture of our organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onMouseEnter={() => setActiveValue(index)}
                >
                  <div className={`backdrop-blur-lg bg-black/30 rounded-2xl p-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:scale-105 ${
                    activeValue === index ? 'ring-2 ring-gray-600/50' : ''
                  }`}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">{value.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Our Journey
              </h2>
              <p className="text-xl text-gray-400">
                From startup to industry leader, here's how we've grown and evolved.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-gray-700 to-gray-800"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="backdrop-blur-lg bg-black/30 rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300">
                      <div className="text-2xl font-bold text-white mb-2">{milestone.year}</div>
                      <div className="text-lg font-semibold text-gray-300 mb-2">{milestone.title}</div>
                      <div className="text-gray-400">{milestone.desc}</div>
                    </div>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full border-4 border-black"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                The brilliant minds behind our success. We're a diverse team of experts passionate about innovation.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="group">
                  <div className="backdrop-blur-lg bg-black/30 rounded-2xl p-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:scale-105 text-center">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {member.image}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">{member.name}</h3>
                    <p className="text-gray-400 mb-4 font-medium">{member.role}</p>
                    <p className="text-gray-500 text-sm mb-6">{member.bio}</p>
                    
                    <div className="flex justify-center space-x-4">
                      <a href={member.social.twitter} className="text-gray-500 hover:text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                      </a>
                      <a href={member.social.linkedin} className="text-gray-500 hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a href={member.social.github} className="text-gray-500 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="backdrop-blur-lg bg-black/30 rounded-3xl p-12 border border-gray-700/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800/20 to-gray-600/20 rounded-3xl"></div>
              
              <div className="relative z-10">
                <Star className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Join Our Journey
                </h2>
                <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                  Ready to be part of something amazing? We're always looking for talented individuals 
                  who share our passion for innovation and excellence.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="group bg-gradient-to-r from-gray-800 to-gray-700 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-gray-700 hover:to-gray-600 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 border border-gray-600/30">
                    <span className="flex items-center justify-center">
                      View Careers
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                  <button className="bg-black/30 backdrop-blur-md border border-gray-700/50 text-white py-4 px-8 rounded-xl font-semibold hover:bg-black/40 hover:border-gray-600/50 transition-all duration-300">
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}