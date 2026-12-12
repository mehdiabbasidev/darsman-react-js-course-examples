import { FETCH_USER_REQUEST, FETCH_USER_SUCCESS, FETCH_USER_FAILLURE } from './ActionTypes';
import axios from 'axios'

const fetchUserRequest = () => {
    return {
        type: FETCH_USER_REQUEST,
        payload: []
    }
}

const fetchUserSuccess = (data) => {
    return {
        type:FETCH_USER_SUCCESS,
        payload:data
    }
}

const fetchUserFaillure = (errorMessage) => {
    return {
        type:FETCH_USER_FAILLURE,
        payload:errorMessage
    }
}


const fetchUsers=()=>{
    return (dispatch)=>{
        dispatch(fetchUserRequest());
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(response=>{
            dispatch(fetchUserSuccess(response.data))
        })
        .catch(error=>{
            dispatch(fetchUserFaillure(error.message))
        })
    }
}


export default fetchUsers;
