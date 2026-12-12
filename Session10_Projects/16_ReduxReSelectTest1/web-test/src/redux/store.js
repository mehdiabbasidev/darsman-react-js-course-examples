import { createStore } from 'redux';
import { productsReducer } from './products/reducers';
const store = createStore(productsReducer);
export default store;
