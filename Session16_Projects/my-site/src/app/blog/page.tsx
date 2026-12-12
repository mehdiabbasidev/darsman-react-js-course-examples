"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import IPost from "../interfaces/IPost";
import Post from "../components/Post";

const page = () => {
  const [posts, setPost] = useState<IPost[]>([]);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts`).then((response) => {
      const posts = response.data.slice(0, 5);
      setPost(posts);
    });
  }, []);

  return (
    <div>
      <h3>Blog List</h3>
      <ul>
        {posts.map((post) => (
          <Post key={post.id} id={post.id} title={post.title} />
        ))}
      </ul>
    </div>
  );
};

export default page;
