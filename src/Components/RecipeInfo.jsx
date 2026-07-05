import { SiNamemc } from "react-icons/si";
import { IoMdTime } from "react-icons/io";
import { PiBowlFood } from "react-icons/pi";
import { FaFireAlt } from "react-icons/fa";
import { SlSpeedometer } from "react-icons/sl";


function RecipeInfo({ name, time, servings, calories, difficulty, image }) {
  return (
    <li key={image}>
              <h2><SiNamemc />: {name}</h2>
              <p><IoMdTime />: {time}</p>
              <p><PiBowlFood />: {servings}</p>
              <p><FaFireAlt />: {calories}</p>
              <p><SlSpeedometer />: {difficulty}</p>
              <img src={image} alt={image} style={{ width: '200px' }}/>
    </li>
  );
}

export default RecipeInfo;