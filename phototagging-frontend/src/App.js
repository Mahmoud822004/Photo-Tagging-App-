import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setImageUrl('');
    setTags([]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert('Please select a file!');

    setLoading(true);
    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('userId', 'demoUser');

    try {
      const res = await axios.post('http://localhost:3000/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setImageUrl(res.data.imageUrl);
      setTags(res.data.tags);
    } catch (err) {
      console.error(err);
      alert('Upload failed!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Photo Tagging App</h1>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Uploading...' : 'Upload & Analyze'}
      </button>

      {imageUrl && (
        <div style={{ marginTop: '20px' }}>
          <h2>Uploaded Image:</h2>
          <img src={imageUrl} alt="Uploaded" style={{ maxWidth: '400px' }} />
        </div>
      )}

      {tags.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2>Tags:</h2>
          <ul>
            {tags.map((tag, idx) => (
              <li key={idx}>{tag}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
