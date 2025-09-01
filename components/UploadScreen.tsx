
import React, { useState, useCallback, ChangeEvent } from 'react';
import { UserImage } from '../types';

interface UploadScreenProps {
  onImageUpload: (image: UserImage) => void;
}

const fileToUserImage = (file: File): Promise<UserImage> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64 = dataUrl.split(',')[1];
      resolve({ base64, dataUrl, mimeType: file.type });
    };
    reader.onerror = (error) => reject(error);
  });

const UploadScreen: React.FC<UploadScreenProps> = ({ onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = useCallback(async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('File is too large. Please select an image under 4MB.');
        setPreview(null);
        return;
      }
      setError(null);
      try {
        const userImage = await fileToUserImage(file);
        setPreview(userImage.dataUrl);
        onImageUpload(userImage);
      } catch (err) {
        setError('Could not process the image file. Please try another one.');
      }
    }
  }, [onImageUpload]);

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg text-center animate-fade-in">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Upload Your Photo</h2>
      <p className="text-gray-500 mb-6">For the best results, use a clear, full-body photo with a neutral background.</p>
      
      <div className="mb-6">
        <label htmlFor="file-upload" className="cursor-pointer inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
          Choose a Photo
        </label>
        <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      
      {preview && (
        <div className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-2">
            <img src={preview} alt="Your upload preview" className="max-h-64 w-auto mx-auto rounded-md" />
        </div>
      )}
    </div>
  );
};

export default UploadScreen;
