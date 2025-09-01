
import React, { useState, useCallback } from 'react';
import { AppScreen, UserImage } from './types';
import { performVirtualTryOn } from './services/geminiService';

import UploadScreen from './components/UploadScreen';
import ClothingUploadScreen from './components/ClothingSelectionScreen';
import ResultScreen from './components/ResultScreen';
import Header from './components/Header';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.UPLOAD);
  const [userImage, setUserImage] = useState<UserImage | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (image: UserImage) => {
    setUserImage(image);
    setCurrentScreen(AppScreen.UPLOAD_CLOTHING);
  };

  const handleGenerate = useCallback(async (clothingImage: UserImage) => {
    if (!userImage) {
      setError('User image is missing. Please upload your photo first.');
      setCurrentScreen(AppScreen.UPLOAD);
      return;
    }

    setIsLoading(true);
    setError(null);
    setCurrentScreen(AppScreen.PROCESSING);

    try {
      const finalImage = await performVirtualTryOn(userImage.base64, userImage.mimeType, clothingImage.base64, clothingImage.mimeType);
      if (finalImage) {
        setResultImage(`data:image/png;base64,${finalImage}`);
        setCurrentScreen(AppScreen.RESULT);
      } else {
        throw new Error('The AI model did not return an image. Please try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(errorMessage);
      setError(`Failed to generate try-on image. ${errorMessage}`);
      setCurrentScreen(AppScreen.UPLOAD_CLOTHING); // Go back to clothing upload
    } finally {
      setIsLoading(false);
    }
  }, [userImage]);

  const handleReset = () => {
    setCurrentScreen(AppScreen.UPLOAD);
    setUserImage(null);
    setResultImage(null);
    setIsLoading(false);
    setError(null);
  };
  
  const handleBackToUploadClothing = () => {
    setCurrentScreen(AppScreen.UPLOAD_CLOTHING);
    setResultImage(null);
    setError(null);
  };


  const renderScreen = () => {
    if (isLoading || currentScreen === AppScreen.PROCESSING) {
      return <LoadingScreen />;
    }

    switch (currentScreen) {
      case AppScreen.UPLOAD:
        return <UploadScreen onImageUpload={handleImageUpload} />;
      case AppScreen.UPLOAD_CLOTHING:
        return (
          <ClothingUploadScreen
            userImagePreview={userImage?.dataUrl}
            onGenerate={handleGenerate}
            error={error}
          />
        );
      case AppScreen.RESULT:
        return (
          <ResultScreen
            resultImage={resultImage}
            onReset={handleReset}
            onTryAnother={handleBackToUploadClothing}
          />
        );
      default:
        return <UploadScreen onImageUpload={handleImageUpload} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto">
          {renderScreen()}
        </div>
      </main>
    </div>
  );
};

export default App;
