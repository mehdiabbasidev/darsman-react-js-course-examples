import React from 'react';
import { useCreateAlbumMutation } from '../app/services/AlbumApi';

function NewAlbum() {
  const [createAlbum, { isLoading }] = useCreateAlbumMutation();

  function submitAlbum(event) {
    event.preventDefault();
    createAlbum(event.target['title'].value);
    event.target.reset();
  }
  
  return (
    <div style={{background: "#cff0ca", width: 800, height: 120, border: "1px solid #ccc", borderRadius: "5px", padding: 5, margin: "10px auto" }}>
      <form onSubmit={(e) => submitAlbum(e)}>
        <h3>New Album</h3>
        <div>
          Title:
          <input type='text' id='title' />
        </div>
        <br />
        <div>
          <input type='submit' value='Add Album' disabled={isLoading} />
          {isLoading && ' Loading...'}
        </div>
      </form>
    </div>
  );
}

export default NewAlbum;