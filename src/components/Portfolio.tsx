import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Download, ExternalLink } from 'lucide-react';

const PORTFOLIO_DATA = {
  personal: {
    name: "George Gichure",
    roles: [
      {
        title: "Data Analyst",
        description: "Uncovering patterns and trends in complex datasets to drive strategic business decisions through advanced statistical analysis and data visualization."
      },
      {
        title: "Data Engineer",
        description: "Building robust data pipelines and scalable architectures that ensure seamless data flow from source to insights, enabling real-time analytics."
      },
      {
        title: "Business Analyst",
        description: "Bridging the gap between technical solutions and business needs, translating data insights into actionable strategies that drive organizational growth."
      },
      {
        title: "Data Scientist",
        description: "Leveraging machine learning and predictive modeling to forecast trends, optimize operations, and unlock hidden opportunities in business data."
      },
      {
        title: "BI Developer",
        description: "Creating interactive dashboards and automated reporting systems that transform raw data into compelling visual stories for stakeholders."
      }
    ],
    email: "georgegichure007@gmail.com",
    phone: "0718089143",
    location: "Nairobi, Kenya",
    profileImage: "https://via.placeholder.com/400x400/6366f1/ffffff?text=Add+Your+Photo",
    tagline: "Transforming complex data into actionable business insights",
    socialLinks: {
      linkedin: "https://linkedin.com/in/george-gichure-5b386a164",
      github: "https://github.com",
      tableau: "https://public.tableau.com"
    }
  },

  about: {
    summary: "I'm an analytical and results-driven professional with expertise across the entire data lifecycle. From data collection and ETL processes to advanced analytics and machine learning, I deliver end-to-end solutions. I specialize in transforming raw data into actionable business insights using cutting-edge tools and methodologies.",
    highlights: ["Data Analytics & ML", "BI Tools & Dashboards", "ETL & Data Pipelines", "Predictive Modeling", "Data Architecture", "Stakeholder Communication"]
  },

  experience: [
    {
      title: "Business Analyst",
      company: "Career Connection Limited",
      location: "Nairobi, Kenya",
      period: "Jan 2024 – Present",
      achievements: [
        "Conducted in-depth data analysis identifying market trends and business opportunities",
        "Developed interactive dashboards using Qlik and Advanced Excel for real-time BI",
        "Automated data pipelines reducing manual effort by 5 hours per week",
        "Designed and implemented ETL processes integrating 8+ data sources",
        "Partnered with C-level stakeholders to recommend data-driven strategic solutions"
      ]
    },
    {
      title: "Senior Business Intelligence Developer",
      company: "Nairobi Municipality / Sybyl",
      location: "Nairobi, Kenya",
      period: "Jan 2022 – Present",
      achievements: [
        "Developed automated ETL workflows increasing reporting efficiency by 100%",
        "Designed interactive dashboards increasing data-driven decision-making by 10%",
        "Optimized data repositories reducing query time by 40%",
        "Managed key data accounts and led operational teams of 5+",
        "Delivered comprehensive BI solutions for 10+ organizations"
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science (Computer Science)",
      school: "Maseno University"
    }
  ],

  skills: [
    {
      category: "Data Analysis & Python",
      skills: ["Python (Pandas, NumPy, Matplotlib)", "SQL", "PostgreSQL", "Statistical Analysis", "Data Mining"]
    },
    {
      category: "Machine Learning",
      skills: ["Scikit-Learn", "Regression Models", "Classification", "Clustering", "Predictive Analytics", "Time Series"]
    },
    {
      category: "Business Intelligence",
      skills: ["Power BI", "Qlik Sense", "Tableau", "Advanced Excel", "IBM Cognos", "Data Storytelling"]
    },
    {
      category: "Data Engineering",
      skills: ["ETL Processes", "Data Pipelines", "Apache Spark", "Hadoop", "Data Governance"]
    },
    {
      category: "Databases",
      skills: ["SQL", "PostgreSQL", "Oracle", "Database Design", "Data Warehouse Architecture"]
    },
    {
      category: "Soft Skills",
      skills: ["Leadership", "Communication", "Problem Solving", "Stakeholder Management", "Project Management"]
    }
  ],

  certifications: [
    { name: "Microsoft Certified: Power BI Data Analyst Associate", issuer: "Microsoft", year: "2024", link: "https://learn.microsoft.com/certifications/" },
    { name: "IBM: Data Visualization with Python", issuer: "IBM", year: "2024", link: "https://www.coursera.org/" },
    { name: "IBM: Python for Data Science", issuer: "IBM", year: "2024", link: "https://www.coursera.org/" },
    { name: "IBM: Spark Fundamentals I", issuer: "IBM", year: "2024", link: "https://www.ibm.com/training" },
    { name: "IBM: Big Data Foundations", issuer: "IBM", year: "2023", link: "https://www.ibm.com/training" },
    { name: "IBM: Hadoop Foundations", issuer: "IBM", year: "2023", link: "https://www.ibm.com/training" }
  ],

  projects: {
    "Power BI": [
      { 
        title: "Banking Analytics Dashboard", 
        description: "Real-time transaction monitoring for East African banks",
        details: ["Monitored 1000+ daily transactions", "99.9% uptime performance", "Reduced reporting time by 70%"],
        status: "Confidential",
        link: null
      },
      { 
        title: "Financial Performance Tracker", 
        description: "Investment portfolio analytics with predictive modeling",
        details: ["Built automated reporting system", "Integrated 5+ data sources", "Reduced review time by 60%"],
        status: "Personal",
        link: "https://github.com"
      }
    ],
    "Qlik Sense": [
      { 
        title: "Claims Distribution Analytics", 
        description: "Multi-dimensional claims pattern analysis dashboard",
        details: ["Analyzed 50K+ claims", "Identified patterns reducing fraud by 15%", "Interactive investigation dashboards"],
        status: "Professional",
        link: null
      }
    ],
    "Python & Machine Learning": [
      { 
        title: "Predictive Analytics Models", 
        description: "Advanced ML solutions for business forecasting",
        details: ["Customer churn prediction (92% accuracy)", "Sales forecasting (RMSE < 5%)", "Anomaly detection"],
        status: "Professional",
        link: "https://github.com"
      }
    ],
    "SQL & Databases": [
      { 
        title: "Data Warehouse Optimization", 
        description: "Complete database optimization project",
        details: ["Reduced query time by 40%", "Implemented indexing strategies", "Automated data refresh"],
        status: "Professional",
        link: null
      }
    ],
    "Tableau": [
      { 
        title: "Executive Dashboard Suite", 
        description: "Multi-level dashboards for C-suite reporting",
        details: ["KPI tracking and monitoring", "Real-time data integration", "Mobile-responsive design"],
        status: "Professional",
        link: "https://public.tableau.com"
      }
    ]
  },

  articles: [
    {
      title: "Advanced Power BI Analytics for Banking Sector",
      excerpt: "Deep dive into creating sophisticated analytics dashboards for financial institutions",
      date: "Jan 2024",
      readTime: "8 min",
      link: "https://linkedin.com/in/george-gichure-5b386a164"
    },
    {
      title: "Data Mining Techniques for Operational Efficiency",
      excerpt: "Exploring methodologies that increased operational efficiency by 20%",
      date: "Dec 2023",
      readTime: "6 min",
      link: "https://linkedin.com/in/george-gichure-5b386a164"
    }
  ],

  services: [
    {
      title: "Advanced Analytics",
      description: "Extract actionable insights from complex datasets using statistical analysis",
      skills: ["Python", "SQL", "Statistical Analysis"]
    },
    {
      title: "Machine Learning Solutions",
      description: "Build predictive models that drive business growth and optimize operations",
      skills: ["Scikit-Learn", "Predictive Modeling", "Forecasting"]
    },
    {
      title: "Business Intelligence",
      description: "Design comprehensive BI solutions with interactive dashboards",
      skills: ["Power BI", "Qlik", "Tableau"]
    },
    {
      title: "Data Engineering",
      description: "Build robust ETL pipelines and scalable data architectures",
      skills: ["ETL Development", "Data Architecture", "Data Governance"]
    }
  ],

  testimonials: [
    {
      name: "Gicheha Gitahu",
      title: "Client Partner | Talent Advisory, Career Connections",
      quote: "George's analytical approach transformed our data strategy. His insights directly impacted our bottom line.",
      email: "gicheha.gitau@gmail.com"
    },
    {
      name: "Titus Olang'",
      title: "Data Specialist, Idinsight",
      quote: "Exceptional problem solver. George delivered complex BI solutions on time and exceeded expectations.",
      email: "tityewanjohi@gmail.com"
    },
    {
      name: "Ann Wahu",
      title: "Pricing and Data Specialist, Bosch",
      quote: "George's expertise in data engineering and machine learning brought substantial value to our projects.",
      email: "stacyannewahu@gmail.com"
    }
  ]
};

export default function Portfolio() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [activeProjectTab, setActiveProjectTab] = useState('Power BI');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.personal.roles.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'articles', label: 'Articles' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="bg-gray-900 text-gray-100">
      <nav className="fixed left-0 top-0 h-screen w-64 bg-slate-900 flex flex-col items-center py-8 z-50 border-r border-slate-800 overflow-y-auto">
        <div className="mb-6">
          <img src={PORTFOLIO_DATA.personal.profileImage} alt="George Gichure" className="w-32 h-32 rounded-full border-4 border-purple-500 object-cover shadow-xl" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2 text-center px-4">{PORTFOLIO_DATA.personal.name}</h2>
        <p className="text-sm text-gray-400 mb-6 text-center px-4">Data Professional</p>
        <div className="flex gap-4 mb-8">
          <a href={PORTFOLIO_DATA.personal.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition"><Github size={20} /></a>
          <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-gray-400 hover:text-purple-400 transition"><Mail size={20} /></a>
          <a href={PORTFOLIO_DATA.personal.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition"><Linkedin size={20} /></a>
          <a href={PORTFOLIO_DATA.personal.socialLinks.tableau} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition"><ExternalLink size={20} /></a>
        </div>
        <div className="flex flex-col gap-2 w-full px-6">
          {navItems.map(item => (
            <button key={item.id} onClick={() => scrollToSection(item.id)} className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === item.id ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-slate-800 hover:text-purple-400'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="ml-64">
        <section id="home" className="min-h-screen px-8 md:px-12 py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center">
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">{PORTFOLIO_DATA.personal.name}</h2>
              <div className="mb-6">
                <p className="text-2xl md:text-3xl font-semibold text-gray-300 mb-4">
                  I am a <span className="text-purple-400 font-bold">{PORTFOLIO_DATA.personal.roles[currentRoleIndex].title}</span>
                </p>
                <p className="text-base text-gray-400 leading-relaxed">
                  {PORTFOLIO_DATA.personal.roles[currentRoleIndex].description}
                </p>
              </div>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed border-l-4 border-purple-500 pl-4">{PORTFOLIO_DATA.personal.tagline}</p>
              <div className="flex gap-4 mb-8 flex-wrap">
                <button onClick={() => scrollToSection('contact')} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition">Get In Touch</button>
                <button onClick={() => scrollToSection('projects')} className="border-2 border-purple-600 text-purple-400 hover:bg-purple-900 px-8 py-3 rounded-lg font-semibold transition">View Projects</button>
              </div>
            </div>
            <div className="flex justify-center">
              <img src={PORTFOLIO_DATA.personal.profileImage} alt="George Gichure" className="w-80 h-80 md:w-96 md:h-96 rounded-full border-4 border-purple-500 object-cover shadow-2xl" />
            </div>
          </div>
        </section>

        <section id="about" className="py-20 px-8 md:px-12 bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">About Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">{PORTFOLIO_DATA.about.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PORTFOLIO_DATA.about.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-gray-700 rounded-lg border border-purple-500">
                      <span className="text-xl text-purple-400 flex-shrink-0">✓</span>
                      <span className="text-gray-200 font-semibold">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-lg h-fit">
                <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-purple-200 text-sm">Location</p>
                    <p className="text-xl font-semibold">{PORTFOLIO_DATA.personal.location}</p>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Email</p>
                    <p className="text-sm break-all">{PORTFOLIO_DATA.personal.email}</p>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Phone</p>
                    <p className="text-lg">{PORTFOLIO_DATA.personal.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="resume" className="py-20 px-8 md:px-12 bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
              <h2 className="text-4xl md:text-5xl font-bold text-white">Resume</h2>
              <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition font-semibold">
                <Download size={20} /> Download CV
              </button>
            </div>

            <div className="mb-12">
              <h3 className="text-3xl font-bold mb-8 text-white">Professional Experience</h3>
              <div className="space-y-6">
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="border-l-4 border-purple-500 pl-6 py-4 bg-gray-800 p-6 rounded-lg">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <div>
                        <h4 className="text-2xl font-bold text-white">{exp.title}</h4>
                        <p className="text-lg text-purple-400 font-semibold">{exp.company}</p>
                      </div>
                      <span className="text-gray-400 text-sm">{exp.period}</span>
                    </div>
                    <p className="text-gray-400 mb-4">{exp.location}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-3 text-gray-300">
                          <span className="text-purple-400 flex-shrink-0">→</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-8 text-white">Education</h3>
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div key={idx} className="border-l-4 border-purple-500 pl-6 py-4 bg-gray-800 p-6 rounded-lg">
                  <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                  <p className="text-purple-400 font-semibold">{edu.school}</p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="text-3xl font-bold mb-8 text-white">Certifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.certifications.map((cert, idx) => (
                  <a key={idx} href={cert.link} target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-4 rounded-lg border border-gray-600 hover:border-purple-500 transition cursor-pointer flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white text-sm">{cert.name}</p>
                      <p className="text-xs text-gray-400">{cert.issuer} • {cert.year}</p>
                    </div>
                    <ExternalLink size={16} className="text-purple-400 flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 px-8 md:px-12 bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Skills & Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.skills.map((skillGroup, idx) => (
                <div key={idx} className="bg-gray-700 p-8 rounded-lg border border-purple-500 hover:border-purple-400 transition">
                  <h3 className="text-2xl font-bold mb-6 text-white">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.skills.map((skill, i) => (
                      <span key={i} className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 px-8 md:px-12 bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Projects & Portfolio</h2>
            <div className="flex flex-wrap gap-3 mb-8">
              {Object.keys(PORTFOLIO_DATA.projects).map((category) => (
                <button key={category} onClick={() => setActiveProjectTab(category)} className={`px-6 py-3 rounded-lg font-semibold transition ${activeProjectTab === category ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-purple-400 border border-gray-700'}`}>
                  {category}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PORTFOLIO_DATA.projects[activeProjectTab].map((project, idx) => (
                <div key={idx} className="bg-gray-800 p-6 rounded-lg border-l-4 border-purple-500 hover:shadow-lg hover:shadow-purple-500 transition">
                  <div className="flex justify-between items-start gap-4 mb-3 flex-wrap">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold flex-shrink-0 ${project.status === 'Confidential' ? 'bg-orange-900 text-orange-200' : project.status === 'Personal' ? 'bg-green-900 text-green-200' : 'bg-purple-900 text-purple-200'}`}>
                      {project.status}
                    </span>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition flex-shrink-0 flex items-center gap-2">
                        <span className="text-sm">View Project</span>
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-white">{project.title}</h4>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <ul className="space-y-2">
                    {project.details.map((detail, i) => (
                      <li key={i} className="text-gray-300 flex gap-2 text-sm">
                        <span className="text-purple-400">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="articles" className="py-20 px-8 md:px-12 bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Articles & Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.articles.map((article, idx) => (
                <a key={idx} href={article.link} target="_blank" rel="noopener noreferrer" className="bg-gray-700 p-8 rounded-lg border border-purple-500 hover:border-purple-400 hover:shadow-lg transition">
                  <h3 className="text-xl font-bold mb-3 text-white">{article.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm">{article.excerpt}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{article.date}</span>
                    <span>{article.readTime} read</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-20 px-8 md:px-12 bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Services I Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PORTFOLIO_DATA.services.map((service, idx) => (
                <div key={idx} className="bg-gray-800 p-8 rounded-lg border-t-4 border-purple-500 hover:shadow-lg transition">
                  <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                  <p className="text-gray-400 mb-6">{service.description}</p>
                  <div>
                    <p className="font-semibold text-sm text-gray-300 mb-3">Core Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {service.skills.map((skill, i) => (
                        <span key={i} className="bg-purple-900 text-purple-200 px-3 py-1 rounded text-sm font-semibold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20 px-8 md:px-12 bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Testimonials & Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PORTFOLIO_DATA.testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-gray-700 p-8 rounded-lg border border-purple-500 hover:border-purple-400 transition">
                  <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                  <div className="border-t border-gray-600 pt-4">
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.title}</p>
                    <p className="text-xs text-gray-500 mt-2">{testimonial.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 px-8 md:px-12 bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">Get In Touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-8 text-white">Contact Information</h3>
                <div className="space-y-6">
                  <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="flex items-start gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                    <Mail className="text-purple-400 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-white">Email</p>
                      <p className="text-purple-400 break-all">{PORTFOLIO_DATA.personal.email}</p>
                    </div>
                  </a>
                  <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="flex items-start gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                    <Phone className="text-purple-400 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-white">Phone</p>
                      <p className="text-purple-400">{PORTFOLIO_DATA.personal.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 p-4 bg-gray-800 rounded-lg">
                    <MapPin className="text-purple-400 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-bold text-white">Location</p>
                      <p className="text-gray-400">{PORTFOLIO_DATA.personal.location}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white p-8 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4">Ready to collaborate?</h3>
                  <p className="mb-6 text-purple-100">Let's discuss how I can transform your data into actionable insights and drive business growth.</p>
                  <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="inline-block bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                    Send Me an Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-gray-950 text-gray-400 py-8 px-8 md:px-12 border-t border-gray-700">
          <div className="max-w-6xl mx-auto text-center">
            <p>&copy; 2025 {PORTFOLIO_DATA.personal.name}. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}