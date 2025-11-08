import React, { useState } from 'react';
import { Upload, Github } from 'lucide-react';

const PortfolioUpload = () => {
  const [repoLink, setRepoLink] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles([...uploadedFiles, ...files]);
  };

  const handleAnalysis = () => {
    console.log('Starting AI Analysis...');
    console.log('Repository:', repoLink);
    console.log('Files:', uploadedFiles);
    // Add your analysis logic here
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Verify Your Expertise</h2>
      <p className="text-gray-600 mb-6">
        Upload your portfolio, connect your code repository and let AI analyze your skills.
      </p>

      {/* File Upload Area */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center mb-6 hover:border-blue-400 transition-colors">
        <Upload className="mx-auto mb-4 text-gray-400" size={48} />
        <p className="text-gray-700 font-medium mb-1">Portfolio Upload</p>
        <p className="text-gray-500 text-sm">
          Drag & drop files or{' '}
          <label className="text-blue-600 hover:underline cursor-pointer">
            Browse
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg"
            />
          </label>
        </p>
        <p className="text-gray-400 text-xs mt-2">Supports .PDF, .PNG, and Code</p>
        
        {uploadedFiles.length > 0 && (
          <div className="mt-4 text-left">
            <p className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</p>
            {uploadedFiles.map((file, index) => (
              <p key={index} className="text-sm text-gray-600">• {file.name}</p>
            ))}
          </div>
        )}
      </div>

      {/* Code Repository Link */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Code Repository Link</label>
        <div className="flex items-center space-x-2">
          <Github className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="https://github.com/your-profile"
            value={repoLink}
            onChange={(e) => setRepoLink(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Start Analysis Button */}
      <button 
        onClick={handleAnalysis}
        className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
      >
        <span>Start AI Analysis</span>
      </button>
    </div>
  );
};

export default PortfolioUpload;