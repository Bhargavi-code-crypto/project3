import React,{useState} from "react";

const Task1 = () => {
  const [file, setFile] = useState(null); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleUpload = (e) => {
      setFile(e.target.files[0]);
      setError(null);
    };

    const handleFileUpload = async () => {
      if (!file) return;
      setLoading(true);
      setError(null);
      try {
        const formData = new FormData();
        formData.append('file', file);
        const response = await fetch('http://localhost:3000/data', {
          method: 'POST',
          body: formData,
        });
        console.log(response);
        if (!response.ok) throw new Error('Failed to upload or download file');
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'response.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div>
        <label htmlFor="fileInput">Upload File:</label>
        <input type="file" id="fileInput" onChange={handleUpload} /><br/>
        <button onClick={handleFileUpload} disabled={!file || loading}>
          {loading ? 'Uploading...' : 'Upload & Download CSV'}
        </button>
        {error && <div style={{color: 'red'}}>{error}</div>}
      </div>
    );
}
export default Task1;