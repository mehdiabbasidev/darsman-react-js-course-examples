import React, { useState } from 'react';
import { useGetAlbumsQuery, useDeleteAlbumMutation } from '../app/services/AlbumApi';

function AlbumList({ setSelectedAlbum }) {


  const [page, setPage] = useState(1);

  const {data: albums, isLoading, isFetching, isError, error } = useGetAlbumsQuery(page);
  const [deleteAlbum] = useDeleteAlbumMutation();
  if (isLoading || isFetching) {
    return <div>loading...</div>;
  }
  if (isError) {
    return <div>{error.status}</div>;
  }
  return (
    <div style={{ width: 600, height: 380, border: "1px solid #ccc", borderRadius: "5px", padding: 5, margin: "10px auto" }}>
      <h3>Album List</h3>
      <table style={{ width: 550, margin: "10px auto" }}>
        <tr>
          <th>Id</th>
          <th>Title</th>
          <th>#</th>
        </tr>
        {
          albums.map((album) => (
            <tr>
              <td>{album.id}</td>
              <td>{album.title}</td>
              <td>
                <button onClick={() => setSelectedAlbum(album)}>edit</button> {' '}
                <button onClick={() => deleteAlbum(album.id)}>delete</button>
              </td>
            </tr>
          ))
        }
      </table>
      <div style={{ textAlign: "center" }}>
        <button disabled={page <= 1} onClick={() => setPage((prev) => prev - 1)}>
          Prev
        </button>
        <button disabled={albums.length < 6} onClick={() => setPage((prev) => prev + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}


export default AlbumList;