import axios from 'axios';

export const fetchPosts = async () => {
    const response = await axios.get('http://localhost:3032/posts');
    return response.data;
};

export const createPost = async (newPost) => {
    const response = await axios.post('http://localhost:3032/posts', newPost);
    return response.data;
};















// export const fetchPosts = async () => {
//     const response = await fetch('http://localhost:3032/posts');
//     return response.json();
// };



// export const createPost = async (newPost) => {
//     const response = await fetch('http://localhost:3032/posts', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(newPost),
//     });

//     return response.json();
// };



