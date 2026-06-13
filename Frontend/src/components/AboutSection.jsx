import React from "react";
import about from "../assets/about.png";

const AboutSection = () => {
  return (
    <section className="text-white mt-16 relative overflow-hidden py-16" id="about">
      <div className="max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 xl:px-16 relative z-10">
        <div data-aos="fade-right">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            More <span className="text-primary">About</span> Me
          </h2>
          <p className="text-gray-400 text-base lg:text-lg mb-10 leading-relaxed">
            I am a B.Tech Electrical and Electronics Engineering graduate with a strong interest in software
            development and modern web technologies. My engineering background has helped me develop
            problem-solving skills, logical thinking, and a structured approach to building solutions. Over
            time, I developed a passion for web development and gained hands-on experience with the MERN stack,
            including MongoDB, Express.js, React.js, and Node.js.
            <br />
            <br />I enjoy creating responsive, user-friendly web applications with clean interfaces and
            efficient backend systems. I have worked on developing full-stack projects involving frontend
            design, REST APIs, database management, and authentication. As a fresher, I am continuously
            improving my skills, exploring new technologies, and looking forward to opportunities where I can
            contribute and grow as a developer.
          </p>
          {/* <div className='grid grid-cols-3 gap-6 max-w-xl'>
            <div className='text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all duration-300 hover:border-cyan-900'>
              <h3 className='text-primary font-bold text-2xl md:text-3xl'>+200</h3>
              <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Clients</p>
            </div>
            <div className='text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all duration-300 hover:border-cyan-900'>
              <h3 className='text-primary font-bold text-2xl md:text-3xl'>+300</h3>
              <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Projects</p>
            </div>
            <div className='text-center rounded-2xl bg-[#111a3e] border border-[#1f1641] p-5 transition-all duration-300 hover:border-cyan-900'>
              <h3 className='text-primary font-bold text-2xl md:text-3xl'>+7</h3>
              <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Years</p>
            </div>
          </div> */}
        </div>
        <div className="mt-16 md:mt-0 flex justify-center lg:justify-end relative" data-a0s="fade-left">
          <div className="relative w-64 h-64 md:w-96 md:h-120">
            <div className="absolute inset-0 z-0 rounded-full shadow-lg border border-primary translate-x-4 translate-y-4"></div>
            <div className="relative z-10 w-full h-full bg-[#111a3e] rounded-full overflow-hidden border border-[#1f1641]">
              <img
                src={about}
                alt="About"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
