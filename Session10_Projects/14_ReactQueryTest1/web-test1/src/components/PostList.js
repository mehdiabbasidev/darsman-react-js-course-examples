import React from 'react';
import { useQuery} from 'react-query';
import { fetchPosts } from '../services/postApi'


function PostList() {
    const { data: posts, isLoading, error } = useQuery('posts', fetchPosts);
   
    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <div>
            <h1>Posts</h1>
            <div>
                {posts.map(post => (
                    <div key={post.id}>
                        <h2 style={{color:'blue'}}>{post.title}</h2>
                        <p>{post.body}</p>
                        <hr />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PostList;
