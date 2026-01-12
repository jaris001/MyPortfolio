import React from 'react'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Dribbble, Send } from 'lucide-react'
import { cn } from '@/libs/utills.js'
import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'

const ContactSection = () => {

  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const SERVICE_ID = "service_6vqqxxu"
  const TEMPLATE_ID = "template_ln6cx3g"
  const PUBLIC_KEY = "k6CMTYZWG_OVob64y"

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true)
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY).then(() => {
      // alert('Message sent successfully!')
      setTimeout(() => {
        toast({
          title: "Message sent successfully!",
          description: "I'll get back to you as soon as possible.",
        })
        setFormData({
          name: '',
          email: '',
          message: '',
        })
      }, 1000)
    }).catch((err) => {
      toast({
        title: "Message failed to send. Please try again.",
        description: err.message,
        variant: "destructive",
      })
      console.log(err)
    }).finally(() => {
      setIsSubmitting(false)
    })

  }

  return (
    <section id='contact' className='py-24 px-5 relative bg-app-background'>
      <div className='container mx-auto max-w-5xl'>
        <h2 className='md:text-4xl text-3xl font-bold text-center mb-4'>Get in
          <span className='text-app-primary'> Touch </span>
        </h2>

        <p className='text-center text-app-foreground max-w-2xl mx-auto'>
          Have a project in mind or want to collaborate? Feel free to reach out!.
          I'm always open to discussing new projects, opportunities to learn, and collaborations.
        </p>
        <div className='grid md:grid-cols-2 gap-12 mt-8'>
          <div className='space-y-8'>
            <h3 className='text-2xl font-bold mb-8'>Contact Information</h3>

            <div className='space-y-6 justify-center'>
              <div className='flex items-start space-x-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <Mail className='w-5 h-5 text-app-primary' />
                </div>
                <div>
                  <h4 className='font-medium mb-1'>Email</h4>
                  <a href="mailto:musasuleiman7989@gmail.com" className='text-app-foreground hover:text-app-primary transition-colors duration-300'>
                    musasuleiman7989@gmail.com
                  </a>
                </div>
              </div>
              <div className='flex items-start space-x-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <Phone className='w-5 h-5 text-app-primary' />
                </div>
                <div>
                  <h4 className='font-medium mb-1'>Phone</h4>
                  <a href="tel:+2348108547989" className='text-app-foreground hover:text-app-primary transition-colors duration-300'>
                    +234 810 854 7989
                  </a>
                </div>
              </div>
              <div className='flex items-start space-x-4'>
                <div className='p-3 rounded-full bg-app-primary/10'>
                  <MapPin className='w-5 h-5 text-app-primary' />
                </div>
                <div>
                  <h4 className='font-medium mb-1'>Location</h4>
                  <a className='text-app-foreground hover:text-app-primary transition-colors duration-300'>
                    Nigeria, Abuja
                  </a>
                </div>
              </div>
              <div className='pt-8'>
                <h4>Connect with me</h4>
                <div className='flex space-x-4 justify-center'>
                  <a href='#'>
                    <Linkedin className='w-5 h-5 text-app-primary' />
                  </a>
                  <a href='#'>
                    <Twitter className='w-5 h-5 text-app-primary' />
                  </a>
                  <a href='#'>
                    <Instagram className='w-5 h-5 text-app-primary' />
                  </a>
                  <a href='#'>
                    <Dribbble className='w-5 h-5 text-app-primary' />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className='bg-app-card p-8 rounded-lg shadow-xs'>
            <h3 className='text-2xl font-semibold mb-6'>Send a Message</h3>

            <form className='space-y-6' onSubmit={handleSubmit}>
              <div className='flex flex-col space-y-2'>
                <label htmlFor='name' className='text-app-foreground font-medium block mb-1 text-start'>Your Name</label>
                <input type="text"
                  id='name'
                  name='from_name'
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder='Suleiman Musa'
                  className='bg-app-background border border-app-border rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-app-primary transition-colors duration-300' />
              </div>
              <div className='flex flex-col space-y-2'>
                <label htmlFor='email' className='text-app-foreground font-medium block mb-1 text-start'>Your Email</label>
                <input type="email"
                  id='email'
                  name='from_email'
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder='musasuleiman7989@gmail.com'
                  className='bg-app-background border border-app-border rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-app-primary transition-colors duration-300' />
              </div>
              <div className='flex flex-col space-y-2'>
                <label htmlFor='message' className='text-app-foreground font-medium block mb-1 text-start'>Your Message</label>
                <textarea
                  id='message'
                  name='message'
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder='Hello, I am interested in your services.'
                  className='bg-app-background border border-app-border rounded-md px-4 py-3 focus:outline-none focus:ring-1 focus:ring-app-primary transition-colors duration-300 resize-none' />
              </div>

              <button type='submit'
                className={cn('cosmic-button w-full flex justify-center items-center gap-2')}
                disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection