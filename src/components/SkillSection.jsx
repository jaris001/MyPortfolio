import React from 'react'
import { useState } from 'react'
import {cn} from "@/libs/utills"

const skills = [
    //Frontend
    {name: "HTML/CSS", level:95, category:"Frontend"},
    {name: "JavaScript", level:80, category:"Frontend"},
    {name: "React", level:80, category:"Frontend"},
    {name: "Tailwind CSS", level:70, category:"Frontend"},

    //Tools
    {name: "Git/Github", level: 75, category:"Tools"},
    {name: "VSCode", level: 75, category:"Tools"},
    {name: "Figma", level: 75, category:"Tools"},
      
  ]

  const categories = ["All", "Frontend", "Tools"]

const SkillSection = () => {

  const [activeCategory, setActiveCategory] = useState("All")

  const filteredSkills = activeCategory === "All" ? skills : skills.filter(skill => skill.category === activeCategory)

  return (
    <section id='skills' className='py-24 px-4 relative bg-app-background/30'>
      <div className='container max-w-5xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
          My <span className='text-app-primary'>Skills</span>
        </h2>

        <div className='flex justify-center gap-4 mb-12'>
          {categories.map((category, index) => (
            <button key={index} 
            className={cn(`px-5 py-2 rounded-full transition-colors duration-300`, 
              activeCategory === category ? "bg-app-primary text-app-primary-foreground" : "")}
            onClick={() => setActiveCategory(category)}>
              {category}
            </button>
          ))}
        </div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filteredSkills.map((skill, index) => (
            <div key={index} className='bg-app-card p-6 rounded-lg shadow-xs card-hover'>
              <div className='text-left mb-4'>
                <h3 className='text-lg font-semibold'>{skill.name}</h3>
              </div>
              <div className='w-full h-2 bg-app-background/50 rounded-full overflow-hidden'>
                <div className='h-2 bg-app-primary origin-left animate-[grow_1.5s_ease-out]' style={{width: `${skill.level}%`}} />
              </div>
              <div className='text-right mt-2'>
                <span className='text-app-foreground/80 text-sm'>{skill.level}%</span>
              </div>
            </div>  
          ))}

        </div>
      </div>
    </section>  
  )
}

export default SkillSection