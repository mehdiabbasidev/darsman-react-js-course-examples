import React from 'react';
import Counter from './components/Counter';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, ps } from './redux/store'


function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={ps}>
        <div className="App">
          <Counter />
        </div>
      </PersistGate>
      
    </Provider>
  );
}

export default App;
