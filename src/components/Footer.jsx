import { ArrowUp } from "lucide-react"

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-app-card relative border-t border-app-border mt-12 pt-8 flex justify-between items-center">
      <p>&copy; {new Date().getFullYear()} MusaTech. All rights reserved.</p>
      <a href="#hero"
      className="p-2 rounded-full bg-app-primary/10 hover:bg-app-primary/20 text-app-primary transition-colors">
        <ArrowUp size={20} />
      </a>
    </footer>
  )
}

export default Footer