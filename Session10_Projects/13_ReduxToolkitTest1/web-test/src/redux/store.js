import todosReducers from './todosSlice';
import counterReducer from './counterSlice';
import {configureStore} from '@reduxjs/toolkit';


const store=configureStore({
    reducer:{
        todos:todosReducers,
        counter: counterReducer,
    }
})
export default store;








// import {createStore,applyMiddleware} from 'redux';
// import todoReducer from './todos/todosReducers';
// import thunk from 'redux-thunk'

// const store=createStore(todoReducer,applyMiddleware(thunk))
// export default store;