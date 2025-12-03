import React, { useState } from 'react';
import axios from 'axios';

function ReplaceForm({ files, onReplace }) {
  const [selected, setSelected] = useState('');
  const [file, setFile] = useState(null);
  const [replacing, setReplacing] = useState(false);

  const handleSelect = (e) => {
    setSelected(e.target.value);
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleReplace = async (e) => {
    e.preventDefault();
    if (!selected || !file) return;
    setReplacing(true);
    try {
      // Delete old file
      await axios.delete(`http://localhost:5000/delete/${selected}`);
      // Upload new file
      const formData = new FormData();
      formData.append('file', file);
      const res = await axios.post('http://localhost:5000/upload', formData);
      onReplace(selected, res.data);
      setSelected('');
      setFile(null);
    } catch (err) {
      alert('Replace failed');
    }
    setReplacing(false);
  };

  return (
    <form onSubmit={handleReplace}>
      <select value={selected} onChange={handleSelect}>
        <option value="">Select file to replace</option>
        {files.map(f => (
          <option key={f.filename} value={f.filename}>{f.originalname}</option>
        ))}
      </select>
      <input type="file" onChange={handleFileChange} />
      <button type="submit" disabled={replacing}>Replace</button>
    </form>
  );
}

export default ReplaceForm;
