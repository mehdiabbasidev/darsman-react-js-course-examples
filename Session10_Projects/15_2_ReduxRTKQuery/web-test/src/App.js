import { useState } from 'react';
import AlbumList from './components/AlbumList';
import NewAlbum from './components/NewAlbum';
import UpdateAlbum from './components/UpdateAlbum';

import { Provider } from 'react-redux';
import { store } from './app/store';

function App() {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  return (
    <Provider store={store}>
      <AlbumList setSelectedAlbum={setSelectedAlbum} />
      <NewAlbum />
      <UpdateAlbum selectedAlbum={selectedAlbum} />
    </Provider>
  );
}

export default App;
