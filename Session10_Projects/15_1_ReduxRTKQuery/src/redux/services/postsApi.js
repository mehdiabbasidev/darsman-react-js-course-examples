import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postsApi = createApi(
  {
    reducerPath: 'postsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3032' }),
    endpoints: (builder) => ({
      //////////////////////////////////////////////
      getPosts: builder.query({
        query: () => 'posts',
        providesTags: ['Posts'],
      }),
      //////////////////////////////////////////////
      addPost: builder.mutation({
        query: (newPost) => ({
          url: 'posts',
          method: 'POST',
          body: newPost,
        }),
         invalidatesTags: ['Posts'],
      }),
      //////////////////////////////////////////////
      deletePost: builder.mutation({
        query: (postId) => ({
          url: `posts/${postId}`,
          method: 'DELETE',
        }),
        invalidatesTags: ['Posts'],
      })
    }),
  });

export const { useGetPostsQuery, useAddPostMutation, useDeletePostMutation } = postsApi;

