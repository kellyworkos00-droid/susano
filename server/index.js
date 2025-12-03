const express = require('express');
const multer = require('multer');
const cors = require('cors');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ filename: req.file.filename, originalname: req.file.originalname });
});

// Delete endpoint
app.delete('/delete/:filename', (req, res) => {
  const filePath = path.join(__dirname, 'uploads', req.params.filename);
  fs.unlink(filePath, err => {
    if (err) return res.status(404).json({ error: 'File not found' });
    res.json({ success: true });
  });
});

// PDF generation endpoint
app.post('/generate-pdf', (req, res) => {
  const { files } = req.body;
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);
  files.forEach(file => {
    const filePath = path.join(__dirname, 'uploads', file);
    if (fs.existsSync(filePath)) {
      doc.image(filePath, { fit: [500, 400], align: 'center' });
      doc.addPage();
    }
  });
  doc.end();
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
