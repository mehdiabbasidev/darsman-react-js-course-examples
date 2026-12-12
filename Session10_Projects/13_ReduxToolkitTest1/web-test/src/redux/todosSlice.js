import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';


export const fetchTodos = createAsyncThunk('todos/fetchTodos',
    async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
        return response.data
    }
)



const initialState = {
    loading: false,
    todoList: [],
    errorMessage: null
}


const todosSlice = createSlice({
    name: 'todos',
    initialState: initialState,
    extraReducers: {
        [fetchTodos.pending]: (state) => {
            state.loading = true
        },
        [fetchTodos.fulfilled]: (state, action) => {
            state.loading = false;
            state.todoList=action.payload;
            state.errorMessage=""
        },
        [fetchTodos.rejected]:(state, action) => {
            state.loading = false;
            state.todoList=[];
            state.errorMessage=action.payload
        }
    }
})

export default todosSlice.reducer