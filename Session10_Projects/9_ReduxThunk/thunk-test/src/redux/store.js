import {createStore,applyMiddleware} from 'redux';
import userReducer from './users/usersReducers';
import thunk from 'redux-thunk'

const store=createStore(userReducer,applyMiddleware(thunk))
export default store;