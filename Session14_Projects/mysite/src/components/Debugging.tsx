import React, { useState, useEffect } from "react";
import axios from "axios";

const Debugging = (props: { name: string; family: string; age: number }) => {
  type post = {
    userId: number;
    id: number;
    title: string;
    body: string;
  };
  const [count, setCount] = useState<number>(0);
  const [message, setMessage] = useState<string>("");
  const [posts, setPost] = useState<post[]>([]);
  const clickHandler = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/posts`).then((response) => {
      const posts = response.data;
      setPost(posts);
    });

    if (count > 3) {
      setMessage("Hello");
    }
  }, [count]);

  return (
    <div>
      <h1>Debugging</h1>
      <h2>Counter: {count}</h2>
      <h2>Message : {message}</h2>
      <button onClick={clickHandler}>Up</button>
      <hr />
      <h3>Name : {props.name}</h3>
      <h3>Family : {props.family}</h3>
      <h3>Age : {props.age}</h3>
      <hr />
      <details>
        <summary style={{fontSize:"1.5rem"}}>Post List</summary>
        <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
      </details>

      
      
    </div>
  );
};

export default Debugging;
