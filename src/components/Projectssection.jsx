import { ExternalLink } from 'lucide-react'
import React from 'react'
import { Github, ExternalLink as ExternalLinkIcon, ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    name: "Shopping App",
    description: "A shopping app built with React and Vanilla CSS.",
    image: "/projects/project1.png",
    tags: ["React", "CSS", "Shopping App"],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    name: "Food Web App",
    description: "Interactive food web app built with React and Vanilla CSS and filtering feature.",
    image: "/projects/project2.png",
    tags: ["React", "Vanilla CSS", "Food App"],
    demoUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    name: "Expense Tracker Web App",
    description: "Interactive expense web app built with React and Vanilla CSS to track expenses and income.",
    image: "/projects/project3.png",
    tags: ["React", "Vanilla CSS", "Expense App"],
    demoUrl: "#",
    githubUrl: "#"
  },
]

const Projectssection = () => {
  return (
    <section id="projects" className="py-24 px-5 relative">
      <div className='container mx-auto max-w-5xl'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-4'>Featured
          <span className='text-app-primary'> Projects</span>
        </h2>

        <p className='text-center text-app-foreground mb-12 max-w-2xl mx-auto'>
          Here are some of my featured projects. 
          Each project is a unique blend of creativity and functionality.
        </p>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {projects.map((project, index) => (
            <div key={index} className='group bg-app-card rounded-lg overflow-hidden shadow-xs card-hover'>
              <div className='sm:h-48 overflow-hidden'>
                <img src={project.image} alt={project.name}
                className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-110'
                />
              </div>
              <div className='p-6'>
                <div className='flex flex-wrap justify-center mb-4'>
                  <span className='text-app-primary font-semibold'>
                    {project.tags.map((tag, index) => (
                      <span key={index} className='px-2 py-1 mr-2 rounded-full bg-app-card text-app-foreground'>#{tag}</span>
                    ))}
                  </span>
                </div>
              <h3 className='text-app-primary text-xl font-semibold text-center mb-2'>{project.name}</h3>
              <p className='text-app-foreground text-center text-sm mb-4'>{project.description}</p>
              <div className='flex  justify-between items-center'>
                <div className='flex space-x-3'>
                  <a href={project.demoUrl} 
                  className='text-app-foreground hover:text-app-primary/80 transition-colors duration-300' target="_blank">
                    <ExternalLink size={20}/>
                  </a>
                  <a href={project.githubUrl} 
                  className='text-app-foreground hover:text-app-primary/80 transition-colors duration-300' target="_blank">
                    <Github size={20}/>
                  </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className='text-center mt-12'>
          <a 
            href="https://github.com/jaris001"
            target="_blank"
            className='cosmic-button w-fit flex items-center mx-auto gap-2'>
            Check My GitHub <ArrowRight size={16}/>
          </a>
        </div>
      </div>

    </section>
  )
}

export default Projectssection