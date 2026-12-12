import React from 'react';
import store from './redux/store';
import { Provider } from 'react-redux';
import TodoList from './components/TodoList';
import Counter from './components/Counter';

function App() {
  return (
    <Provider store={store}>
      <Counter/>
      <hr />
      <TodoList />
    </Provider>

  );
}

export default App;
