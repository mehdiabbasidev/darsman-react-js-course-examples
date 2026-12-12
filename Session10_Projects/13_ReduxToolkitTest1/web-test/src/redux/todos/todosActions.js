// import { FETCH_TODOS_REQUEST,FETCH_TODOS_SUCCESS,FETCH_TODOS_FAILLURE } from './ActionTypes';
// import axios from 'axios'

// const fetchTodosRequest = () => {
//     return {
//         type: FETCH_TODOS_REQUEST,
//         payload: []
//     }
// }

// const fetchTodosSuccess = (data) => {
//     return {
//         type:FETCH_TODOS_SUCCESS,
//         payload:data
//     }
// }

// const fetchTodosFaillure = (errorMessage) => {
//     return {
//         type:FETCH_TODOS_FAILLURE,
//         payload:errorMessage
//     }
// }


// const fetchTodos=()=>{
//     return (dispatch)=>{
//         dispatch(fetchTodosRequest());
//         axios.get('https://jsonplaceholder.typicode.com/todos')
//         .then(response=>{
//             dispatch(fetchTodosSuccess(response.data))
//         })
//         .catch(error=>{
//             dispatch(fetchTodosFaillure(error.message))
//         })
//     }
// }


// export default fetchTodos;
