import { Briefcase, Code, User } from 'lucide-react'
import React from 'react'

const AboutSection = () => {
  return (
    <section id="about" className='py-24 px-4 relative'>
      <div className='container max-w-5xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
          About <span className='text-app-primary'>Me</span>
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          <div className='space-y-6'>
            <h3 className='text-2xl font-semibold'>Passionate Web Developer</h3>
            <p className='text-app-foreground/80'>
              with 2+ years of experience in 
              web development and a keen interest in 
              creating innovative and user-friendly applications.
            </p>
            <p className='text-app-foreground/80'>
              I'm a passionate developer with a passion for 
              creating innovative and user-friendly applications 
              and a strong background in web development 
              and a keen interest in learning new technologies to 
              improve my skills and stay up-to-date with the latest trends.
            </p>

            <div className='flex flex-col md:flex-row pt-4 gap-4 justify-center'>
              <a href="#contact" className='cosmic-button'>
                Get in Touch
              </a>
              <a href="#" className='py-2 px-4 border rounded-full border-app-primary text-app-primary hover:bg-app-primary hover:text-app-background transition-colors duration-300'>
                Download CV
              </a>
            </div>
          </div>

          <div className='grid gap-6'>
            <div className='gradient-border p-6 card-hover'>
              <div className='flex items-center gap-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <Code className='w-6 h-6 text-app-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    Web Development
                  </h4>
                  <p className='text-app-foreground/80'>
                    Creating innovative and user-friendly 
                    applications with modern frameworks and tools.
                  </p>
                </div>
              </div>
            </div>  
            <div className='gradient-border p-6 card-hover'>
              <div className='flex items-center gap-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <User className='w-6 h-6 text-app-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    UI/UX Design
                  </h4>
                  <p className='text-app-foreground/80'>
                    Designing user-friendly and intuitive interfaces 
                    for a seamless user experience.
                  </p>
                </div>
              </div>
            </div>
            <div className='gradient-border p-6 card-hover'>
              <div className='flex items-center gap-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <Briefcase className='w-6 h-6 text-app-primary'/>
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>
                    Project Management
                  </h4>
                  <p className='text-app-foreground/80'>
                    Managing projects from start to finish 
                    with a focus on delivering high-quality results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection