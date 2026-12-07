import './App.css'
import { useEffect, useState } from 'react'
import { Filter } from './components/Filter'
import { Cards } from './components/Cards'
import { Categories, Projects } from './data/Project'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    return localStorage.getItem('selectedCategory') || 'All'
  })

  useEffect(() => {
    localStorage.setItem('selectedCategory', selectedCategory)
  }, [selectedCategory]);

  const filteredProjects =
    selectedCategory === 'All'
      ? Projects
      : Projects.filter((project) => project.category === selectedCategory)

  return (
    <div className='app'>
      <Navbar />
      <main className='main-container'>
        <Hero />
        <About />
        <Contact />
      </main>
      <section className="projects-section" id="projects">
        <h1>Projects</h1>
        <Filter
          categories={Categories}
          onSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
        />
        <Cards projects={filteredProjects} />
      </section>
    </div>
  )
}

export default App
