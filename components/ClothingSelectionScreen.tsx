
import React, { useState, useCallback, ChangeEvent } from 'react';
import { UserImage } from '../types';

interface ClothingUploadScreenProps {
  userImagePreview?: string;
  onGenerate: (clothingImage: UserImage) => void;
  error?: string | null;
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


const ClothingUploadScreen: React.FC<ClothingUploadScreenProps> = ({
  userImagePreview,
  onGenerate,
  error,
}) => {
  const [clothingImage, setClothingImage] = useState<UserImage | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = useCallback(async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setUploadError('File is too large. Please select an image under 4MB.');
        setClothingImage(null);
        return;
      }
      setUploadError(null);
      try {
        const image = await fileToUserImage(file);
        setClothingImage(image);
      } catch (err) {
        setUploadError('Could not process the image file. Please try another one.');
      }
    }
  }, []);

  const handleGenerateClick = () => {
    if (clothingImage) {
      onGenerate(clothingImage);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg w-full max-w-md animate-fade-in">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2 text-center">Upload Clothing</h2>
      <p className="text-gray-500 mb-6 text-center">For best results, use a clear photo of the clothing item against a plain background.</p>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <div className="flex justify-center items-end gap-4 mb-6 min-h-[8rem]">
        {userImagePreview && (
            <div className="text-center">
                <img src={userImagePreview} alt="You" className="h-32 w-auto rounded-lg shadow-md object-cover" />
                <p className="text-xs text-gray-500 mt-1">Your Photo</p>
            </div>
        )}
        {clothingImage && (
            <div className="text-center">
                <img src={clothingImage.dataUrl} alt="Clothing preview" className="h-32 w-auto rounded-lg shadow-md object-contain" />
                <p className="text-xs text-gray-500 mt-1">Clothing Item</p>
            </div>
        )}
      </div>

      <div className="mb-6">
        <label htmlFor="clothing-upload" className="cursor-pointer inline-flex items-center justify-center w-full px-6 py-3 border-2 border-dashed border-gray-300 text-base font-medium rounded-md text-gray-600 bg-gray-50 hover:bg-gray-100 transition-colors">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
            {clothingImage ? 'Change Clothing Photo' : 'Choose Clothing Photo'}
        </label>
        <input id="clothing-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
      </div>

      {uploadError && <p className="text-red-500 text-sm mb-4 text-center">{uploadError}</p>}

      <button
        onClick={handleGenerateClick}
        disabled={!clothingImage}
        className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        aria-label="Generate virtual try-on outfit"
      >
        Generate My Outfit
      </button>
    </div>
  );
};

export default ClothingUploadScreen;
