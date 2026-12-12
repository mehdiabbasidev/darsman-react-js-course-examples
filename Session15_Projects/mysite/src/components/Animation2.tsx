import React, { useState } from 'react'
import { CSSTransition } from "react-transition-group";
import '../styles/style.css'

const Animation3 = () => {
  const [isEnter, setIsEnter] = useState<boolean>(false);

  const changeState = () => {
    setIsEnter(isEnter => !isEnter)
  }
  
  return (
    <div>
      <h2 className="title2">React Transition Group-Fade IN Fade Out</h2>
      <div className="box-button">
        <button onClick={changeState}>Enter/Exit</button>
      </div>
      <CSSTransition
        in={isEnter}
        classNames="my-class"
        timeout={{ enter: 1000, exit: 1000 }} 
      >
        <div className='box1'>Mehdi Abbasi</div>
      </CSSTransition>
    </div>
  )
}

export default Animation3