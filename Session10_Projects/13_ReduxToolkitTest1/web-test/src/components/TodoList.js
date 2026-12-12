import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {fetchTodos} from "../redux/todosSlice"

const TodoList = () => {
  const todoList = useSelector((state) => state.todos.todoList);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTodos());
  }, []);

  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {todoList.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;







// import React, { useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import fetchTodos from '../redux/todos/todosActions';

// const TodoList = () => {
//   const todoList = useSelector((state) => state.todoList);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(fetchTodos());
//   }, []);

//   return (
//     <div>
//       <h2>Todo List</h2>
//       <ul>
//         {todoList.map(todo => (
//           <li key={todo.id}>{todo.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default TodoList;
