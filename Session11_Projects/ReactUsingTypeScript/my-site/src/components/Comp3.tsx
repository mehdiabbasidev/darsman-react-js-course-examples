import React from 'react'
import Person from '../dataTypes/types/Person'

// Props in React by TypeScript


type Test={
  name:string,
  family:string,
  avg:number
}

const Comp3 = (props:Test) => {
  return (
    <div>
      <h3>Name : {props.name}</h3>
      <h3>Family : {props.family}</h3>
      <h3>Avg : {props.avg}</h3>
    </div>
  )
}

export default Comp3


// type Test={
//   name:string,
//   family:string,
//   avg:number
// }

// const Comp3:React.FC<Test> = ({name,family,avg}) => {
//   return (
//     <div>
//       <h3>Name : {name}</h3>
//       <h3>Family : {family}</h3>
//       <h3>Avg : {avg}</h3>
//     </div>
//   )
// }

// export default Comp3






// type People={
//   people:Person[]
// }

// const Comp3:React.FC<People> = ({people}) => {
//   return (
//     <div>
//       <ul>
//         {people.map(person=><li>{person.id} - {person.name} - {person.family}</li>)}
//       </ul>
//     </div>
//   )
// }

// export default Comp3




// type People={
//   people:Person[]
// }
// const Comp3:React.FC<People> = ({people}) => {
//   const renderItems:JSX.Element[]=people.map(person=>(<li>{person.id} - {person.name} - {person.family}</li>));
//   return (
//     <div>
//       <ul>
//         {renderItems}
//         <hr />
//         {renderItems}

//       </ul>
//     </div>
//   )
// }

// export default Comp3