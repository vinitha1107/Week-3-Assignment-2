import { useState } from "react";
import "./App.css";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploadedImage, setUploadedImage] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setUploadedImage("");
      setMessage("");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setUploadedImage(data.image);
      } else {
        setMessage(data.message || "Upload failed!");
      }
    } catch (error) {
      setMessage("Server connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="upload-container">
        <h1>Image Upload App</h1>
        <p>Upload and preview your images</p>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
        />

        {preview && (
          <div className="preview-section">
            <h3>Image Preview</h3>
            <img src={preview} alt="Preview" />
          </div>
        )}

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Uploading..." : "Upload Image"}
        </button>

        {message && <p className="message">{message}</p>}

        {uploadedImage && (
          <div className="uploaded-section">
            <h3>Uploaded Image</h3>
            <img src={uploadedImage} alt="Uploaded" />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;