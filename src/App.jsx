import './App.css'
import recipies from './recipies.json'
import Recipe from './Components/Recipe'


function App() {

  return (
    <>
          <Recipe data={recipies}/>
    </>
  )
}

export default App
