import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import ProjectsTeaser from '@/components/ProjectsTeaser'
import Skills from '@/components/Skills'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <ProjectsTeaser />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </>
  )
}
