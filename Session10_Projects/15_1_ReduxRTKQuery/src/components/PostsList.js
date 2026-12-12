import  { useState } from 'react';
import { useGetPostsQuery, useAddPostMutation, useDeletePostMutation } from '../redux/services/postsApi';

const PostsList = () => {
  const { data: posts, error, isLoading } = useGetPostsQuery();

  const [deletePost, { isLoading: isDeletingPost }] = useDeletePostMutation();

  const [addPost, { isLoading: isAddingPost }] = useAddPostMutation();
  
  const [newPostTitle, setNewPostTitle] = useState('');

  const handleAddPost = async () => {
    if (newPostTitle) {
      const npost={ title: newPostTitle};
      await addPost(npost); 
      setNewPostTitle('');
    }
  };

  const handleDeletePost = async (postId) => {
    await deletePost(postId);
  };



  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h2>Posts List</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            {post.title}
            <button onClick={() => handleDeletePost(post.id)} disabled={isDeletingPost}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <div>




        <input
          type="text"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />
        <button onClick={handleAddPost} disabled={isAddingPost}>
          Add Post
        </button>
      </div>
    </div>
  );
};

export default PostsList;







