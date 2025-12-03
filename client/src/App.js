import React, { useState } from 'react';
import UploadForm from './UploadForm';
import FileList from './FileList';
import ReplaceForm from './ReplaceForm';
import DownloadPDF from './DownloadPDF';


function App() {
  const [files, setFiles] = useState([]);

  const handleUpload = (fileData) => {
    setFiles([...files, fileData]);
  };

  const handleDelete = (filename) => {
    setFiles(files.filter(f => f.filename !== filename));
  };

  const handleReplace = (oldFilename, newFileData) => {
    setFiles(files => files.map(f => f.filename === oldFilename ? newFileData : f));
  };

  return (
    <div>
      <h1>Document Manager</h1>
      <UploadForm onUpload={handleUpload} />
      <ReplaceForm files={files} onReplace={handleReplace} />
      <DownloadPDF files={files} />
      <FileList files={files} onDelete={handleDelete} />
    </div>
  );
}

export default App;
