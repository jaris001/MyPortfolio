import React from 'react'
import ThemeToggle from '@/components/ThemeToggle'
import StarBackground from '@/components/StarBackground'
import NavBar from '@/components/NavBar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import SkillSection from '@/components/SkillSection'
import Projectssection from '@/components/Projectssection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

const Home = () => {
  return (
    <div className="min-h-screen bg-app-background text-app-foreground overflow-x-hidden ">
      <ThemeToggle/>
      <StarBackground/>
      <NavBar />
      <main>
        <HeroSection/>
        <AboutSection/>
        <SkillSection/>
        <Projectssection/>
        <ContactSection/>
      </main>
      <Footer/>
    </div>
  )
}

export default Home