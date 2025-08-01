"use client";

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "./App.css";
import "aos/dist/aos.css";
import emailjs from 'emailjs-com';
import DarkVeil from "./components/darkveil";
import { BackgroundGradientAnimation } from "./components/background";
import { motion } from "framer-motion";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [aboutAnimate, setAboutAnimate] = useState(false);
  
  const allProjects = [
    {
      image: "/spotidados.png",
      title: "Spotidados",
      description: "A collaborative front-end Spotify data analysis app designed to provide users with personalized music statistics and insights. By sourcing data from a custom-built database, we focused on delivering clear, interactive visualizations that reflect individual listening habits. The project emphasized user-friendly design, smooth navigation, and engaging data presentation to enhance the overall experience.",
      tools: ["React", "Next.js", "Node.js", "Tailwind", "Data Visualization", "TypeScript"],
      github: "https://github.com/arwaaziz32/spotidados",
      aos: "fade-right"
    },
    {
      image: "/abc.png",
      title: "SkillSwap",
      description: "A collaborative platform that empowers users to exchange skills by offering their own expertise and learning new abilities from others in the community. Designed to foster an inclusive, peer-to-peer learning environment, the platform features customizable user profiles, a smart matching system that connects users based on their interests and availability, and built-in communication tools to facilitate seamless interaction.",
      tools: ["React", "Node.js", "Tailwind", "MongoDB", "Express", "Socket.io"],
      github: "https://github.com/arwaaziz32/Skillswap",
      aos: "fade-up"
    },
    {
      image: "/toytale.png",
      title: "Toytale",
      description: "Toytale is a web-based marketplace where parents and caregivers can donate, trade, or sell gently used toys and children's books. Designed with community and circularity in mind, it gives families the chance to declutter with purpose, discover preloved treasures, and reduce waste while keeping the magic of childhood alive. (This project won the 10th Bytes4Future Hackathon)",
      tools: ["React", "Node.js", "Tailwind", "MongoDB", "Express", "Socket.io"],
      github: "https://github.com/arwaaziz32/Toytale",
      aos: "fade-left"
    }
  ];

  // Responsive projects per slide: 1 on mobile, 3 on desktop
  const projectsPerSlide = isMobile ? 1 : 3;
  
  // Group projects into slides
  const projectSlides = [];
  for (let i = 0; i < allProjects.length; i += projectsPerSlide) {
    projectSlides.push(allProjects.slice(i, i + projectsPerSlide));
  }

  // Check if mobile on mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projectSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projectSlides.length) % projectSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Reset slide when switching between mobile/desktop
  useEffect(() => {
    setCurrentSlide(0);
    // Refresh AOS when switching between mobile/desktop
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, [isMobile]);

  // Refresh AOS when slide changes
  useEffect(() => {
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, [currentSlide]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false, // Allow animations to play multiple times
      offset: 100, // Trigger animations 100px before element comes into view
      easing: 'ease-in-out',
    });
    
    // Refresh AOS after initial load
    setTimeout(() => {
      AOS.refresh();
    }, 500);
  }, []);
const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await emailjs.sendForm(
        'service_sk0bzar', // Replace with your EmailJS service ID
        'template_ptxcwci', // Replace with your EmailJS template ID
        e.target,
        'Kq2ueFnDsPhsyzPJd' // Replace with your EmailJS public key
      );

      console.log('Email sent successfully:', result.text);
      alert("Message sent successfully! Thank you for reaching out.");
      e.target.reset(); // Clear the form
    } catch (error) {
      console.error('Error sending email:', error);
      alert("Sorry, there was an error sending your message. Please try again.");
    }
  };
  return (
    <div className="relative bg-gradient-to-b from-black via-black to-[#090e2b] text-white font-sans pt-20">

  {/* Background Grid */}
  <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
    <div className="bg-grid-pattern w-full h-full opacity-[0.03] animate-pulse" />
  </div>

  {/* Navbar */}
  <nav className="fixed top-0 left-0 w-full z-50 flex flex-wrap justify-between items-center px-6 py-4 border-b border-white/10 bg-black/80 backdrop-blur shadow-lg">
    <img src="/mylogo.png" alt="Logo" className="h-10 w-auto" />
    <div className="flex flex-wrap gap-4 mt-2 md:mt-0 md:gap-6 text-sm md:text-base">
      <a href="#about" className="hover:text-[#1A29FF] transition">About</a>
      <a href="#skills" className="hover:text-[#1A29FF] transition">Skills</a>
      <a href="#timeline" className="hover:text-[#1A29FF] transition">Journey</a>
      <a href="#projects" className="hover:text-[#1A29FF] transition">Projects</a>
      <a href="#contact" className="hover:text-[#1A29FF] transition">Contact</a>
    </div>
  </nav>

  {/* Hero Section */}
  <section className="min-h-[500px] sm:min-h-[640px] md:min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 text-center relative z-10">

    {/* Background Animation */}
    <div className="absolute inset-0 z-0 pointer-events-none">
      <DarkVeil />
    </div>

    {/* Hero Content */}
    <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center justify-center">

     {/* Hero Content */}
<div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center justify-center mt-14 sm:mt-0">

  {/* Name Heading */}
  <div className="relative inline-block mb-1">
    <h2 className="text-[3rem] sm:text-[4rem] md:text-[7rem] lg:text-[8rem] xl:text-[9rem] font-extrabold -mt-16 leading-tight text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)] select-none">
      ARWA AZIZ
    </h2>
  </div>

  {/* Subtitle */}
  <p className="text-base sm:text-lg md:text-2xl lg:text-3xl xl:text-3xl text-gray-300 max-w-2xl mx-auto md:mt-0 px-2">
    Full-stack Developer passionate about modern web interfaces and immersive experiences.
  </p>

  {/* Call to Action Button */}
  <a
    href="#projects"
    className="mt-8 sm:mt-6 inline-block px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold rounded-full bg-gradient-to-r from-[#6F3DFF] to-[#10009B] text-white shadow-md hover:shadow-lg transition"
  >
    See What I’ve Crafted
  </a>
</div>
</div>
  </section>




      {/* About Section */}
      <section
  id="about"
  className="scroll-mt-20 sm:scroll-mt-28 pt-16 sm:pt-24 px-8"
>
  <div className="max-w-5xl mx-auto text-center">
    <h3
      data-aos="fade-up"
      className="text-3xl font-bold mb-10"
    >
      About Me
    </h3>
    <p
      data-aos="fade-up"
      data-aos-delay="100"
      className="text-gray-300 text-xl transition-opacity duration-700"
    >
      Hi, I’m Arwa Aziz — a passionate full-stack developer and designer with a love for turning ideas into meaningful digital experiences. My journey blends the logic of code with the creativity of design. I specialize in building responsive, user-centric web applications using modern technologies like React, Tailwind CSS, and Node.js, while also focusing on UI/UX that speaks to people. Whether I’m designing a seamless interface or structuring the backend for efficiency and performance, my goal is always to create with purpose. Every project I take on is a chance to learn, grow, and craft something that connects — because for me, development isn’t just about writing code, it’s about solving problems with beauty and clarity.
    </p>
  </div>
</section>
      {/* Skills Section */}
<section id="skills" className="py-24 px-8 text-center">

  <h3 className="text-3xl font-bold mr-2 mb-12">Skills & Technologies</h3>

  <div className=" mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

    {/* Languages */}
    <div>
      <h4 className="text-xl font-semibold mb-4 text-white">Languages</h4>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4">

        {["HTML", "CSS", "JavaScript", "SQL", "TypesSript"].map((skill, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 20}
            className="border border-white/30 rounded-xl p-4 bg-transparent flex justify-center items-center"
          >
            <span className="text-white">{skill}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Libraries & Frameworks */}
    <div>
      <h4 className="text-xl font-semibold mb-4 text-white">Frameworks, Libraries & Databases</h4>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4">

        {["React", "Next.js", "Node.js", "Express", "SQLite", "MongoDB", "Tailwind", "Vite"].map((skill, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 20}
            className="border border-white/30 rounded-xl p-4 bg-transparent flex justify-center items-center"
          >
            <span className="text-white">{skill}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Tools & Platforms */}
    <div>
      <h4 className="text-xl font-semibold mb-4 text-white">Tools & Platforms</h4>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4">

        {["Git", "GitHub","Rest APIs", "VS Code", "Insomnia", "IBM Cognos", "Google Sheets", "Microsoft Office"].map((tool, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 20}
            className="border border-white/30 rounded-xl p-4 bg-transparent flex justify-center items-center"
          >
            <span className="text-white">{tool}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Design & Productivity */}
    <div>
      <h4 className="text-xl font-semibold mb-6 text-white">Design & Productivity</h4>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-4">

        {["Figma", "UI/UX","Canva", "Wireframing", "Design Systems" ].map((tool, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 20}
            className="border border-white/30 rounded-xl p-4 bg-transparent flex justify-center items-center"
          >
            <span className="text-white">{tool}</span>
          </div>
        ))}
      </div>
    </div>

  </div>
</section>
{/* My Journey */}
<section id="timeline" className="py-12 md:py-24 px-4 md:px-8 text-center scroll-mt-16 md:scroll-mt-24">

  <h3 className="text-3xl font-bold mb-12 text-white">My Journey</h3>

  
  {/* Desktop horizontal line */}
<div className="hidden md:block w-full h-0.5 bg-white/30 mb-1"></div>

  

  {/* Mobile Timeline: vertical layout */}
  <div className="block md:hidden relative border-l-2 border-white/30 pl-6 mx-auto max-w-xl">
    {[
      {
        year: "2025",
        title: "Junior Full-Stack Developer Program",
        details: "Bytes4Future — Aga Khan Foundation, Portugal"
      },
      {
        year: "2023 – 2024",
        title: "Aga Khan HR & TKN Member",
        details: "Organized programs and supported knowledge-based projects"
      },
      {
        year: "2023",
        title: "Intern — SOS Children’s Village",
        details: "Provided academic and emotional support in child development"
      },
      {
        year: "2021 – 2023",
        title: "Fsc (Pre-Medical)",
        details: "Punjab Group of Colleges — Pakistan"
      },
      {
        year: "2019 – 2021",
        title: "O-Levels",
        details: "Jinnah Highs School System — Pakistan"
      },
      {
        year: "2012 – 2023",
        title: "Senior Guide — Aga Khan Youth & Sports Board",
        details: "Leadership, service, and youth development programs"
      },
    ].map((item, index) => (
      <div key={index} data-aos="fade-up" data-aos-delay={index * 100} className="mb-8 relative text-left">
        {/* Dot */}
        <div className="absolute left-[-22px] top-1 w-4 h-4 bg-[#141F9C] rounded-full shadow-lg border border-white"></div>
        {/* Content */}
        <span className="text-sm text-[#1A29FF] font-medium">{item.year}</span>
        <h4 className="text-lg font-semibold text-white mt-1">{item.title}</h4>
        <p className="text-gray-400 text-sm mt-1">{item.details}</p>
      </div>
    ))}
  </div>

  {/* Desktop Timeline: horizontal layout */}
  <div className="hidden md:flex flex-wrap justify-center gap-x-8 gap-y-16 px-1">
    {[
      {
        year: "2025",
        title: "Junior Full-Stack Developer Program",
        details: "Bytes4Future — Aga Khan Foundation, Portugal"
      },
      {
        year: "2023 – 2024",
        title: "Aga Khan HR & TKN Member",
        details: "Organized programs and supported knowledge-based projects"
      },
      {
        year: "2023",
        title: "Intern — SOS Children’s Village",
        details: "Provided academic and emotional support in child development"
      },
      {
        year: "2021 – 2023",
        title: "Fsc (Pre-Medical)",
        details: "Punjab Group of Colleges — Pakistan"
      },
      {
        year: "2019 – 2021",
        title: "O-Levels",
        details: "Jinnah Highs School System — Pakistan"
      },
      {
        year: "2012 – 2023",
        title: "Senior Guide — Aga Khan Youth & Sports Board",
        details: "Leadership, service, and youth development programs"
      },
    ].map((item, index) => (
      <div key={index} data-aos="fade-up" data-aos-delay={index * 100} className="flex flex-col items-center justify-start w-64 flex-shrink-0">
        <div className="w-4 h-4 bg-[#141F9C] rounded-full shadow-lg mb-3"></div>
        <span className="text-sm text-[#141F9C]">{item.year}</span>
        <h4 className="text-lg font-semibold text-white mt-1">{item.title}</h4>
        <p className="text-gray-400 text-sm mt-1">{item.details}</p>
      </div>
    ))}
  </div>
</section>



      {/* Projects Section */}
<section id="projects" className="py-20 px-8">
  <div className="max-w-6xl mx-auto">
    <h3 className="text-3xl mt-3 font-bold text-center mb-12 text-white">Projects</h3>

    <div className="relative">
      {/* Navigation Buttons */}
      {projectSlides.length > 1 && (
        <>
          {/* Left Button */}
<button 
  className="absolute left-[-27px] md:-left-16 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-[#1A29FF]/30 backdrop-blur-md border border-[#1A29FF]/40 
    rounded-full flex items-center justify-center text-white hover:bg-[#1A29FF]/50 transition z-10 text-lg md:text-xl"
  onClick={prevSlide}
>
  ‹
</button>

{/* Right Button */}
<button 
  className="absolute right-[-27px] md:-right-16 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-[#1A29FF]/30 backdrop-blur-md border border-[#1A29FF]/40 
    rounded-full flex items-center justify-center text-white hover:bg-[#1A29FF]/50 transition z-10 text-lg md:text-xl"
  onClick={nextSlide}
>
  ›
</button>

        </>
      )}

      {/* Carousel Container */}
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentSlide * 100}%)`,
          }}
        >
          {projectSlides.map((slide, slideIndex) => (
            <div key={slideIndex} className="w-full flex-shrink-0">
              <div className="flex flex-col md:flex-row justify-center items-stretch gap-4 md:gap-8 px-4 md:px-0">
                {slide.map((project, projectIndex) => (
                  <div 
                    key={projectIndex}
                    data-aos={project.aos}
                    className={`min-h-[480px] flex flex-col justify-between bg-[#141F7C]/30 backdrop-blur-md border border-[#1A29FF]/20 
                    rounded-xl p-4 md:p-6 shadow-lg hover:shadow-[#1A29FF]/40 transition w-full md:w-1/3 max-w-sm mx-auto md:max-w-none
                    ${projectIndex === 2 ? 'animate-slide-in-right-down' : ''}`}
                  >
                    <div className="flex flex-col flex-grow">
                      <div>
                        <img src={project.image} alt={`${project.title} Project`} className="w-full object-cover rounded-lg mb-4" />
                        <h4 className="text-xl font-semibold mb-2 text-white">{project.title}</h4>
                        <p className="text-gray-300 text-sm">
                          {project.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.tools.map(tool => (
                            <span key={tool} className="px-3 py-1 text-xs font-medium text-white bg-[#1A29FF]/20 border border-[#1A29FF]/30 rounded">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex-grow" />
                      <div className="mt-4 mb-2">
                        <div className="border rounded border-[#1A29FF]/40 bg-black/20 w-20 h-10 flex items-center justify-center">
                          <p className="text-white flex items-center justify-center text-sm m-0">
                            <a href={project.github} target="_blank">Github</a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Navigation */}
      {projectSlides.length > 1 && (
        <div className="flex justify-center mt-8 gap-3">
          {projectSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition ${
                currentSlide === index
                  ? "bg-[#1A29FF]"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      )}
    </div>
  </div>
</section>


{/* Contact */}
<section
  id="contact"
  className="scroll-mt-20 sm:scroll-mt-28 py-24 px-8 text-white"
>
  <div
    className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
    data-aos="fade-up"
    data-aos-delay="0"
  >
    {/* Left Side Message */}
    <div>
      <h3 className="text-7xl -mt-16 font-bold mb-8 text-[#FFFFFF]/90">Let's Connect</h3>
      <p className="text-gray-300 text-lg leading-relaxed">
        I'd love to hear from you — whether it's about tech, collaboration, creative ideas or just saying hi.  
        Fill out the form and I’ll get back to you as soon as I can!
      </p>
      {/* Social Buttons */}
<div className="mt-6 flex gap-4">
  <a
    href="https://github.com/arwaaziz32"
    target="_blank"
    rel="noopener noreferrer"
    className="px-4 py-2 rounded-md border border-white/80 text-white bg-transparent hover:bg-[#8E66FF]/20 transition text-sm font-medium"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/arwaaziz32/"
    target="_blank"
    rel="noopener noreferrer"
    className="px-4 py-2 rounded-md border border-white/80 text-white bg-transparent hover:bg-[#8E66FF]/20 transition text-sm font-medium"
  >
    LinkedIn
  </a>
</div>

      <div className="mt-8 space-x-4">
        <span className="text-[#8E66FF] font-medium">arwaaziz32@gmail.com</span>
      </div>
    </div>

    {/* Right Side Form */}
    <form className="space-y-6" onSubmit={handleSubmit}>
      <input
        type="text"
        name="user_name" // <-- must match your EmailJS template variable
        placeholder="Full name"
        className="w-full px-4 py-3 bg-black border border-white/30 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8E66FF]"
      />
      <input
        type="email"
        name="user_email" // <-- must match your EmailJS template variable
        placeholder="Email"
        className="w-full px-4 py-3 bg-black border border-white/30 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8E66FF]"
      />
      <textarea
        rows={5}
        name="message" // <-- must match your EmailJS template variable
        placeholder="What's on your mind?"
        className="w-full px-4 py-3 bg-black border border-white/30 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8E66FF]"
      />
      <button
        type="submit"
        className="color-shift-border w-full py-3 text-white font-semibold bg-black rounded-md"
      >
        Send Message
      </button>
    </form>
  </div>
</section>


    </div>
  );
}