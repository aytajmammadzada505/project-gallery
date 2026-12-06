import './App.css'
import { useEffect, useState } from 'react'
import { Filter } from './components/Filter'
import { Cards } from './components/Cards'
import { Categories, Projects } from './data/Project'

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
      <h1>Marvel Gallery</h1>
      <Filter
        categories={Categories}
        onSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />
      <Cards projects={filteredProjects}></Cards>
    </div>
  )
}

export default App
