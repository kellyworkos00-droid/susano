import React from 'react';
import axios from 'axios';

function DownloadPDF({ files }) {
  const handleDownload = async () => {
    if (!files.length) {
      alert('No files to include in PDF');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/generate-pdf', { files: files.map(f => f.filename) }, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'document.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('PDF download failed');
    }
  };

  return (
    <button onClick={handleDownload}>Download PDF</button>
  );
}

export default DownloadPDF;
