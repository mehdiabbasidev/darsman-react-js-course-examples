import React from 'react'
import { useTest } from './hooks/test'


const Comp12CustomHook1 = () => {
  return (
    <div>Number : {useTest(20)} </div>
  )
}

export default Comp12CustomHook1