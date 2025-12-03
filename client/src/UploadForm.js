import React, { useState } from 'react';
import axios from 'axios';

function UploadForm({ onUpload }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:5000/upload', formData);
      onUpload(res.data);
      setFile(null);
    } catch (err) {
      alert('Upload failed');
    }
    setUploading(false);
  };

  return (
    <form onSubmit={handleUpload}>
      <input type="file" onChange={handleFileChange} />
      <button type="submit" disabled={uploading}>Upload</button>
    </form>
  );
}

export default UploadForm;
