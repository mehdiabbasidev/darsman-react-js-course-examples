import React from 'react';
import { useUpdateAlbumMutation } from '../app/services/AlbumApi';

function UpdateAlbum({selectedAlbum}) {
  const [updateAlbum, { isLoading }] = useUpdateAlbumMutation();

  function submitAlbum(event) {
    event.preventDefault();
    updateAlbum({ id: selectedAlbum.id, title: event.target['title'].value });
    event.target.reset();
  }

  return (
    <div style={{background:"#d5e6ff", width: 800, height: 150, border: "1px solid #ccc", borderRadius: "5px", padding: 5, margin: "10px auto" }}>
      <form onSubmit={(e) => submitAlbum(e)}>
        <h3>Update Album</h3>
        <div>
          {selectedAlbum ? `${selectedAlbum.id}- ${selectedAlbum.title}` : 'No Selected Album'}
        </div>
        <div>
          Title:
          <input type='text' id='title' />
        </div>
        <br />
        <div>
          <input type='submit' value='Update Album' disabled={!selectedAlbum || isLoading}/>
          {isLoading && ' Loading...'}
        </div>
      </form>
    </div>
  );
}

export default UpdateAlbum;