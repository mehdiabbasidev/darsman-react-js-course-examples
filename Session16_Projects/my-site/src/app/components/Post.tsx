import React from "react";
import Link from "next/link";
import { NextPage } from "next";
import IPost from "../interfaces/IPost";

const Post: NextPage<IPost> = (post) => {
  return (
    <li>
      <Link href={`/blog/${post.id}`}>{post.title}</Link>
    </li>
  );
};

export default Post;
