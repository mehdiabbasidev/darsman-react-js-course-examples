import React from 'react'
import PostList from './components/PostList'
import AddPost from './components/AddPost'

import { QueryClient, QueryClientProvider } from 'react-query'
const queryClient = new QueryClient()

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AddPost/>
      <PostList />
    </QueryClientProvider>
  )
}

export default App