import { createStore,applyMiddleware } from 'redux';
import counterReducer from './counter/counterReducer';
import logger from 'redux-logger'


const store = createStore(counterReducer,applyMiddleware(logger));
export default store

