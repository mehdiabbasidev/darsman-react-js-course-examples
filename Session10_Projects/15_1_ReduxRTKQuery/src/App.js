import React from 'react';
import PostsList from './components/PostsList';
import { Provider } from 'react-redux';
import store from './redux/store';

function App() {
  return (
    <Provider store={store}>
      <PostsList />
    </Provider>
  );
}

export default App;
