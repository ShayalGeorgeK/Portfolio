import { Cpu, Database, Layers, Layout, Terminal } from 'lucide-react'
import React from 'react'
import { FaDesktop, FaJava, FaNodeJs, FaReact, FaTools } from 'react-icons/fa'

const Skills = () => {

  const skills = [
    {
      id: 1,
      title: "Langauges",
      techs:["Javascript",],
      icon: FaDesktop
    },
    {
      id: 2,
      title: "Frontend",
      techs:[ "HTML5","CSS","React.js","Tailwind CSS"],
      icon: FaReact
    },
    {
      id: 3,
      title: "Backend",
      techs:["Node.js","Express.js","REST APIs"],
      icon: FaNodeJs
    },
    {
      id: 4,
      title: "DataBase",
      techs:["MongoDB","SQL"],
      icon: Database
    },
    {
      id: 5,
      title: "Tools",
      techs:["Git","GitHub","VS Code"],
      icon: FaTools
    },
  ]

  return (
    <section className='text-white py-28 relative overflow-hidden' id='skills'>
      <div className='max-w-7xl mx-auto px-6 lg:px-16 relative z-10 text-center'>
          <div data-aos='fade-right'>
            <h2 className='text-4xl md:text-5xl font-extrabold mb-12'>
              Technical <span className='text-primary'>Skills</span>
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-5 gap-6'>
              {skills.map((skill) => {
                const SkillIcon = skill.icon;
                return (
                  <div key={skill.id} className='p-6 border bg-[#111a3e] rounded-xl border-cyan-700 text-center cursor-pointer hover:border-b-4 hover:border-b-cyan-800 hover:border-r-4 hover:border-r-cyan-900 hover:-translate-y-1 transition-all duration-300'>
                    <div className='w-16 h-16 mx-auto rounded-full flex items-center justify-center border border-blue-950 bg-[#0e1735] mb-4'>
                      <SkillIcon className='w-8 h-8 text-primary'/>
                    </div>
                    <h3 className='text-xl mb-2 font-bold'>
                      {skill.title}
                    </h3>
                    <p className='text-sm text-zinc-300'>
                      {skill.techs.join(', ')}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
    </section>
  )
}

export default Skills