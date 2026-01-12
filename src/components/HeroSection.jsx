import React from 'react'
import { ArrowDown } from 'lucide-react'

const HeroSection = () => {
  return (
   <section id="hero" className='relative min-h-screen flex flex-col items-center justify-center px-4'>
    <div className='container max-w-4xl mx-auto text-center z-10'>
       <div className='space-y-6'>
        <h1 className='text-4xl font-bold md:text-6xl tracking-tight'>
          <span className=' opacity-0 animate-fade-in'> Hi, I'm </span>
          <span className=' text-app-primary opacity-0 animate-fade-in-delay-1'> Suleiman </span>
          <span className=' text-gradient opacity-0 animate-fade-in-delay-2'> Musa </span>
        </h1>
        <p className='opacity-0 animate-fade-in-delay-3 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto'>
          I'm a passionate software developer with a strong background 
          in web development and a keen interest in creating 
          innovative and user-friendly applications.
        </p>
        <div>
          <a href="#projects" className='cosmic-button opacity-0 animate-fade-in-delay-4 py-4'>
            View My Work
          </a>
        </div>
        </div> 
    </div>

    <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce'>
      <span className='text-sm opacity-0 animate-fade-in mb-2'>Scroll</span>
      <ArrowDown className='w-6 h-6 text-app-primary'/>
    </div>
   </section>
  )
}

export default HeroSection