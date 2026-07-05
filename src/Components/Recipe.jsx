import RecipeInfo from "./RecipeInfo"

function Recipe({data}) {
  return  <ul>{
          data.map(({name, time, servings, calories, difficulty, image}) =>{
            return <RecipeInfo key={image} name={name} time={time} servings={servings} calories={calories} difficulty={difficulty} image={image}/>
          })
          }</ul>
}

export default Recipe