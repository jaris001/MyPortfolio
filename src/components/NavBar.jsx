import React from 'react'
import { cn } from '@/libs/utills'
import { useState, useEffect } from 'react'
import { X, Menu } from 'lucide-react'

const links = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)


  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])
  return (
    <nav className={cn('fixed z-40 w-full transition-all duration-300',
      isScrolled ? 'bg-app-background/90 backdrop-blur-md shadow-xs py-3' : 'py-5',
    )}>
      <div className='container flex items-center justify-between w-full'>
        <a href="#hero" className='text-xl font-bold text-app-primary flex items-center px-12 sm:px-24 md:px-28 lg:px-32'>
          <span className='relative z-10'>
            <span className='text-glow text-app-foreground'>Big</span> Jaris
          </span>
        </a>

        {/*desktop navigation*/}
        <div className='space-x-8 hidden md:flex mx-auto'>
          {links.map((link) => (
            <a key={link.name} href={link.href} className='text-app-foreground/80 hover:text-app-primary/80 transition-colors duration-300 '>
              {link.name}
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden p-2 text-app-foreground z-50"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}{" "}
        </button>

        {/* mobile navigation */}
        <div className={cn(
          // Use fixed with explicit 0 positions
          'fixed top-0 left-0 w-screen h-screen bg-app-background/95 backdrop-blur-md z-40',
          'flex flex-col items-center justify-center',
          'transition-all duration-300 md:hidden',
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}>
          <div className='flex flex-col space-y-8 text-center text-xl'>
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className='text-app-foreground/80 hover:text-app-primary/80 transition-colors duration-300'
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar 