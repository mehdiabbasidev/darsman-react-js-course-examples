import React, { useState } from 'react'
import { CSSTransition } from "react-transition-group";
import '../styles/style.css'

const Animation3 = () => {
  const [isEnter, setIsEnter] = useState(false);
  const animatItem = () => {
    setIsEnter(isEnter => !isEnter)
  }
  return (
    <div>
      <h2 className="title2">React Transition Group - Slide In Slide Out</h2>
      <div className="box-button">
        <button onClick={animatItem}>{!isEnter?"Enter":"Exit"}</button>
      </div>
      <CSSTransition
        in={isEnter}
        classNames="my-slide"
        timeout={5000}
      >
        <div className='box2'>Test2</div>
      </CSSTransition>
    </div>
  )
}

export default Animation3