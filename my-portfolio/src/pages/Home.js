
import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaPaintBrush, FaCode, FaMobileAlt,FaGamepad } from "react-icons/fa";
import { FaReact, FaNodeJs, FaPython, FaJava, FaAws, FaLinux, FaDatabase, FaHtml5, FaCss3Alt, FaJs, FaGitAlt } from "react-icons/fa";
import { SiMongodb, SiMysql, SiPhp, SiCplusplus, SiC, SiBootstrap, SiTailwindcss, SiExpress, SiFigma, SiFlutter, SiScala } from "react-icons/si";



const projects = [
  {
    title: "FutureFinder",
    desc: "A platform linking students, alumni, and institutes for career support and opportunities.",
    tags: ["Html", "Css", "JavaScript","php", "MySQL"],
    img: "/Frame 3.png", // Replace with your project image
  },
  {
    title: "Car Rental System",
    desc: "A car rental platform offering real-time availability, direct booking, and flexible payments.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    img: "/123.jpg", // Replace with your project image
  },
  {
    title: "ConstruxFlow",
    desc: "A modern website for a tech startup, featuring ConstruxFlow—a construction management tool.",
    tags: ["React", "Spring Boot", "PostgreSQL", "TailwindCSS"],
    img: "/2.jpg", // Replace with your project image
  },
  {
    title: "GameX Website",
    desc: "Professional website design for a tech startup with modern aesthetics.",
    tags: ["Unity", "Game Development", "Web Design", "UI/UX"],
    img: "/game.jpg", // Replace with your project image
  },

];

const certificates = [
  {
    title: "Unity Essentials Pathway",
    issuer: "Unity",
    date: "June 2025",
    img: "/blob.png",
  },
  {
    title: "AWS Educate Introduction to Cloud 101",
    issuer: "Amazon Web Services",
    date: "August 2024",
    img: "/image.png",
  },
  {
    title: "Career Essentials in Data Analysis",
    issuer: "Microsoft and LinkedIn Learning",
    date: "November 2024",
    img: "/link.jpeg",
  },
  {
    title: "SpiritX",
    issuer: "MoraSpirit 360 university of Moratuwa",
    date: "June 2025",
    img: "/mora.jpeg",
  },
];


const skills = [
  { name: "React", icon: <FaReact className="text-4xl" color="#61DAFB" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-4xl" color="#339933" /> },
  { name: "Python", icon: <FaPython className="text-4xl" color="#3776AB" /> },
  { name: "Java", icon: <FaJava className="text-4xl" color="#007396" /> },
  { name: "AWS", icon: <FaAws className="text-4xl" color="#FF9900" /> },
  { name: "Linux", icon: <FaLinux className="text-4xl" color="#FCC624" /> },
  { name: "MySQL", icon: <SiMysql className="text-4xl" color="#4479A1" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-4xl" color="#47A248" /> },
  { name: "PHP", icon: <SiPhp className="text-4xl" color="#777BB4" /> },
  { name: "C++", icon: <SiCplusplus className="text-4xl" color="#00599C" /> },
  { name: "C", icon: <SiC className="text-4xl" color="#A8B9CC" /> },
  { name: "Bootstrap", icon: <SiBootstrap className="text-4xl" color="#7952B3" /> },
  { name: "TailwindCSS", icon: <SiTailwindcss className="text-4xl" color="#06B6D4" /> },
  { name: "Express", icon: <SiExpress className="text-4xl" color="#000000" /> },
  { name: "Figma", icon: <SiFigma className="text-4xl" color="#F24E1E" /> },
  { name: "Flutter", icon: <SiFlutter className="text-4xl" color="#02569B" /> },
  { name: "Scala", icon: <SiScala className="text-4xl" color="#DC322F" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-4xl" color="#E34F26" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-4xl" color="#1572B6" /> },
  { name: "JavaScript", icon: <FaJs className="text-4xl" color="#F7DF1E" /> },
  { name: "Git", icon: <FaGitAlt className="text-4xl" color="#F05032" /> },
];


const Home = () => {
  const [activeTab, setActiveTab] = useState("skills");
  return (
    <main className="bg-navy min-h-screen font-poppins text-pure_white">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 bg-navy fixed top-0 left-0 w-full z-50">
        <div className="text-3xl font-bold text-teal">Portfolio</div>
        <nav className="space-x-9 mr-32">
          <a href="#home" className="text-nickel hover:text-teal transition text-lg">Home</a>
          <a href="#about" className="text-nickel hover:text-teal transition text-lg">About</a>
          <a href="#projects" className="text-nickel hover:text-teal transition text-lg">Projects</a>
          <a href="#skills" className="text-nickel hover:text-teal transition text-lg">Skills</a>
          <a href="#contact" className="text-nickel hover:text-teal transition text-lg">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="flex flex-col items-center justify-center py-16 px-4 mt-20 scroll-mt-24">
        <div className="flex items-center gap-10 mb-6">
           <div className="w-44 h-44 flex items-center justify-center rounded-full shadow-lg bg-[radial-gradient(ellipse_at_center,_#01c38d_0%,_#191e29_100%)]">
  <img
    src="/profile.png"
    alt="Profile"
    className="w-36 h-36 rounded-full"
  />
</div>


            <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-2 text-pure_white">
                Hello, I'm <span className="text-teal"><br></br>Imandi Muthugala</span>
                </h1>
                <h2 className="text-xl md:text-2xl font-medium mb-4 text-pure_white mt-2">
                Full Stack Developer & Creative UI/UX <br></br> Designer
                </h2>
            </div>
            </div>

        <p className="max-w-4xl text-nickel mb-8 text-lg ml-32">
          I specialize in designing and developing robust, efficient web solutions that seamlessly blend functionality with aesthetics. I work with both front-end and back-end technologies to create intuitive and engaging digital experiences.
         <div className=" mb-4 mt-14 flex gap-7">
          <a
            href="#projects"
            className="bg-teal text-pure_white px-6 py-3 rounded-lg font-semibold shadow hover:bg-dark_blue transition"
          >
            View My Work
          </a>
          <div className="flex gap-5 justify-center mt-4">
            <p className="text-pure_white text-xl">Connect with me :</p>
          <a href="https://github.com/Imandividara" target="_blank" rel="noopener noreferrer" className="text-nickel hover:text-teal text-2xl">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/imandi-muthugala-995a29261/" target="_blank" rel="noopener noreferrer" className="text-nickel hover:text-teal text-2xl">
            <FaLinkedin />
          </a>
          <a href="mailto:imandividaramuthugala@gmail.com" className="text-nickel hover:text-teal text-2xl">
            <FaEnvelope />
          </a>
        </div>
          
        </div>
        </p>
        
    
      </section>

    <div className="h-1 bg-gradient-to-r from-teal via-pure_white to-teal my-14 w-3/4 mx-auto rounded-full opacity-30" />


<section id="about" className="bg-navy py-20 px-6">
  <h2 className="text-4xl font-bold text-center text-pure_white mb-6">
    What I Do
  </h2>
  <p className="text-center text-nickel mb-14 max-w-2xl mx-auto text-lg">
    From design to deployment, I offer tailored services that bring your digital vision to life with precision and creativity.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
    {/* Card Template */}
    {[
      {
        title: "UI/UX Design",
        icon: <FaPaintBrush className="text-3xl text-pure_white" />,
        bg: "bg-teal",
        desc: "Crafting seamless and elegant interfaces to elevate user experience.",
        bullets: ["Wireframing & Prototyping", "User Testing", "Design Systems"]
      },
      {
        title: "Web Development",
        icon: <FaCode className="text-3xl text-pure_white" />,
        bg: "bg-teal",
        desc: "Modern and scalable web applications with full-stack architecture.",
        bullets: ["Full Stack Apps", "API Integration", "SEO & Accessibility"]
      },
      {
        title: "Mobile Design",
        icon: <FaMobileAlt className="text-3xl text-pure_white" />,
        bg: "bg-teal",
        desc: "Mobile-first responsive design with brand-consistent layouts.",
        bullets: ["Cross-platform UI", "Performance Layouts", "Brand Consistency"]
      },
      {
        title: "Game Development",
        icon: <FaGamepad className="text-3xl text-pure_white" />,
        bg: "bg-teal",
        desc: "Immersive game worlds built with modern engines and creative storytelling.",
        bullets: ["2D/3D Game Design", "Unity & Unreal", "Interactive Storytelling"]
      },
    ].map(({ title, icon, bg, desc, bullets }, idx) => (
      <div
        key={idx}
        className="mb-8 rounded-3xl backdrop-blur-lg bg-dark-navy border border-teal/30 shadow-[0_8px_30px_rgb(1,195,141,0.15)] hover:shadow-[0_12px_40px_rgb(1,195,141,0.3)] hover:-translate-y-2 transition-all duration-300 p-8 flex flex-col items-center text-center min-h-[380px]"
      >
        <div className={`w-16 h-16 mb-6 rounded-full flex items-center justify-center shadow-xl ${bg}`}>
          {icon}
        </div>
        <h3 className="text-2xl font-semibold text-pure_white mb-3">{title}</h3>
        <p className="text-nickel text-base mb-4">{desc}</p>
        <ul className="text-nickel text-sm list-disc list-inside space-y-1 text-left">
          {bullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>

</section>


<div className="h-1 bg-gradient-to-r from-teal via-pure_white to-teal my-14 w-3/4 mx-auto rounded-full opacity-30" />




      <section id="projects" className="py-24 px-6 bg-navy">
  <h2 className="text-4xl font-bold text-center text-pure_white mb-4">Featured Projects</h2>
  <p className="text-center text-nickel mb-8 text-lg">A showcase of my recent work and collaborative efforts</p>

  <div className="flex overflow-x-auto gap-8 pb-4 max-w-full px-16 mx-auto hide-scrollbar">
  {projects.map((project, idx) => (
    <div
      key={idx}
      className="min-w-[320px] max-w-xs flex-shrink-0 bg-dark-navy p-6 rounded-3xl bg-opacity-60 backdrop-blur-lg border border-teal/30 shadow-[0_8px_30px_rgb(1,195,141,0.15)] hover:shadow-[0_12px_40px_rgb(1,195,141,0.3)] hover:-translate-y-2 transition-all duration-300 flex flex-col"
    >
      <div className="overflow-hidden rounded-2xl mb-4 w-full h-48 mx-auto">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="text-xl font-semibold text-pure_white mb-2 text-center">{project.title}</h3>
      <p className="text-nickel text-base mb-4 text-center">{project.desc}</p>
      <p className="text-nickel text-sm italic text-center mb-2 mt-2">
  <span className="font-medium text-teal not-italic">Technologies :</span> {project.tags.join(', ')}
</p>

    </div>
  ))}
</div>

</section>


<div className="h-1 bg-gradient-to-r from-teal via-pure_white to-teal my-14 w-3/4 mx-auto rounded-full opacity-30" />

  {/* Tabbed Skills & Certificates Section */}
      <section id="skills" className="bg-dark-navy py-12">
        <h2 className="text-4xl font-bold text-center mb-6 mt-12">Expertise & Credentials</h2>
        <p className="text-center text-nickel mt-8 text-lg max-w-3xl mx-auto mb-8">
          I apply a comprehensive set of advanced skills and recognized credentials to deliver innovative, reliable, and impactful digital solutions.
        </p>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <button
            className={`px-6 py-2 font-semibold rounded-t-lg border-b-4 transition-colors duration-300 mr-4 ${
              activeTab === "skills" ? "border-teal text-teal" : "border-transparent text-nickel"
            }`}
            onClick={() => setActiveTab("skills")}
          >
            Skills
          </button>
          <button
            className={`px-6 py-2 font-semibold rounded-t-lg border-b-4 transition-colors duration-300 ${
              activeTab === "certificates" ? "border-teal text-teal" : "border-transparent text-nickel"
            }`}
            onClick={() => setActiveTab("certificates")}
          >
            Certificates
          </button>
        </div>

        {/* Content */}
        {activeTab === "skills" && (
          <>
            
            <div className="flex flex-wrap justify-center gap-6 mb-16">
              {skills.map((skill, idx) => (
                <div key={idx} className="flex flex-col items-center bg-navy px-6 py-3 rounded-lg shadow">
                  {skill.icon}
                  <span className="text-nickel font-semibold text-lg mt-2">{skill.name}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "certificates" && (
          <div className="flex overflow-x-auto gap-8 pb-4 max-w-full px-16 mx-auto hide-scrollbar">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="min-w-[320px] max-w-xs flex-shrink-0 bg-dark-navy p-6 rounded-3xl bg-opacity-60 backdrop-blur-lg border border-teal/30 shadow-[0_8px_30px_rgb(1,195,141,0.15)] hover:shadow-[0_12px_40px_rgb(1,195,141,0.3)] hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                <div className="overflow-hidden rounded-2xl mb-4 w-ful h-48 mx-auto">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-pure_white mb-2 text-center">{cert.title}</h3>
                <p className="text-nickel text-base mb-1 text-center">Issued by {cert.issuer}</p>
                <p className="text-nickel text-sm text-center">{cert.date}</p>
              </div>
            ))}
          </div>
        )}
      </section>


<div className="h-1 bg-gradient-to-r from-teal via-pure_white to-teal my-14 w-3/4 mx-auto rounded-full opacity-30" />


      <section id="contact" className="py-16 text-center bg-navy">
  <h2 className="text-4xl font-bold mt-20 mb-8">Let's Work Together</h2>
  <p className="text-nickel mb-10 max-w-2xl mx-auto">
    Ready to bring your ideas to life? I'm always excited to collaborate on new projects and creative challenges. Whether you have a question, want to discuss a potential project, or just want to connect, feel free to reach out!
  </p>

  {/* Quick Contact Info */}
  <div className="flex flex-col md:flex-row justify-center gap-1 mb-10 mx-8">
    <div className="bg-dark-navy rounded-2xl p-6 shadow flex-1">
      <h3 className="text-xl font-semibold text-teal mb-2">Email</h3>
      <a href="mailto:imandividaramuthugala@email.com" className="text-nickel hover:text-teal transition text-base">
        imandividaramuthugala@gmail.com
      </a>
    </div>
    <div className="bg-dark-navy rounded-2xl p-6 shadow flex-1">
      <h3 className="text-xl font-semibold text-teal mb-2">Location</h3>
      <p className="text-nickel text-base">Colombo, Sri Lanka (Remote & Onsite)</p>
    </div>
    <div className="bg-dark-navy rounded-2xl p-6 shadow flex-1">
      <h3 className="text-xl font-semibold text-teal mb-2">Availability</h3>
      <p className="text-nickel text-base">Open for full-time opportunities</p>
    </div>
  </div>

  {/* Call to Action Buttons */}
  <div className="flex flex-wrap justify-center gap-4 mb-8">
    <a href="/doc.pdf" className="bg-teal text-pure_white px-6 py-2 rounded font-semibold shadow hover:bg-dark_blue transition " download>Download CV</a>
    
  </div>

  {/* Social Links */}
  <div className="flex gap-6 justify-center mb-10">
    <a href="https://github.com/Imandividara" target="_blank" rel="noopener noreferrer" className="text-nickel hover:text-teal text-2xl">
      <FaGithub />
    </a>
    <a href="https://www.linkedin.com/in/imandi-muthugala-995a29261/" target="_blank" rel="noopener noreferrer" className="text-nickel hover:text-teal text-2xl">
      <FaLinkedin />
    </a>
    <a href="mailto:imandividaramuthugala@email.com" className="text-nickel hover:text-teal text-2xl">
      <FaEnvelope />
    </a>
  </div>

  
</section>

    </main>
  );
};

export default Home;
