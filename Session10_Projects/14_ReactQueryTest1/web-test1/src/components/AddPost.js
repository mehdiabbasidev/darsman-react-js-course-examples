import React, { useState } from 'react'
import { useMutation, useQueryClient } from 'react-query';
import { createPost } from '../services/postApi'

const AddPost = () => {
    const [newPostTitle, setNewPostTitle] = useState('');
    const [newPostBody, setNewPostBody] = useState('');
   
    const queryClient = useQueryClient();

    const addPostMutation = useMutation(createPost, {
        onSuccess: () => {
            queryClient.invalidateQueries('posts');
        },
        onError:(error)=>{
            alert("Error : "+error)
        }
    });

    const handleAddPost = () => {
        if (newPostTitle && newPostBody) {
            const newPost = {
                title: newPostTitle,
                body: newPostBody
            };

            addPostMutation.mutate(newPost);
            setNewPostTitle('');
            setNewPostBody('');
        }
    };


    return (
        <div>
            <h1>Add Post</h1>
            <form>
                <div>
                    Post Title  : 
                    <input
                        type="text"
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                    />
                </div>
                <div>
                    Post Body : 
                    <textarea 
                        value={newPostBody} 
                        onChange={(e) => setNewPostBody(e.target.value)}>
                    </textarea>
                </div>
                <div>
                    <button type='button' onClick={handleAddPost}>
                        Add Post
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AddPost