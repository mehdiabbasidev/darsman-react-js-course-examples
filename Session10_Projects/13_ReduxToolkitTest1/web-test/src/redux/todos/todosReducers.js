// import { FETCH_TODOS_REQUEST,FETCH_TODOS_SUCCESS,FETCH_TODOS_FAILLURE } from './ActionTypes';

// const initialState = {
//     loading: false,
//     todoList: [],
//     errorMessage: null
// }

// const todoReducer = (state = initialState, action) => {
//     switch (action.type) {
//         case FETCH_TODOS_REQUEST:
//             return { ...state, loading: true }
//         case FETCH_TODOS_SUCCESS:
//             return { ...state, loading: false, todoList: action.payload, errorMessage: null }
//         case FETCH_TODOS_FAILLURE:
//             return { ...state, loading: false, todoList: [], errorMessage: action.payload }
//         default:
//             return state;
//     }

// }


// export default todoReducer;