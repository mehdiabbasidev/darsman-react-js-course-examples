import { createStore } from 'redux';
import counterReducer from './counter/counterReducer';


import {persistStore, persistReducer} from 'redux-persist'
import storage from 'redux-persist/lib/storage'


const persistConfig={
    key:'rood',
    storage:storage
}

const persistReducers=persistReducer(persistConfig,counterReducer)

export const store = createStore(persistReducers);
export const ps=persistStore(store)



