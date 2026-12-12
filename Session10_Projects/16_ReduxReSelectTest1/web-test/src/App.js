import React from 'react'
import Products from './components/Products'
import { Provider } from 'react-redux';
import store from './redux/store';
const App = () => {
  return (
    <Provider store={store}>
      <Products />
    </Provider>
  )
}

export default App