import React from 'react';
import axios from 'axios';

function FileList({ files, onDelete }) {
  const handleDelete = async (filename) => {
    if (!window.confirm('Delete this file?')) return;
    try {
      await axios.delete(`http://localhost:5000/delete/${filename}`);
      onDelete(filename);
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <ul>
      {files.map((file) => (
        <li key={file.filename}>
          {file.originalname}
          <button onClick={() => handleDelete(file.filename)} style={{marginLeft: '10px'}}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default FileList;
