
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Styling your look...",
  "Adjusting the fit...",
  "Matching the lighting...",
  "Applying realistic shadows...",
  "Almost ready!"
];

const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg">
      <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin mb-6"></div>
      <h2 className="text-xl font-semibold text-gray-700 mb-2">Generating Your Preview</h2>
      <p className="text-gray-500 transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default LoadingScreen;
