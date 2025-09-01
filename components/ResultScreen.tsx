
import React from 'react';

interface ResultScreenProps {
  resultImage: string | null;
  onReset: () => void;
  onTryAnother: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ resultImage, onReset, onTryAnother }) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg text-center animate-fade-in">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">See Yourself in New Clothes</h2>
      <p className="text-gray-500 mb-6">Here's your virtual try-on result!</p>
      
      {resultImage ? (
        <div className="mb-6 border rounded-lg overflow-hidden shadow-inner">
          <img src={resultImage} alt="Virtual try-on result" className="w-full h-auto" />
        </div>
      ) : (
        <div className="mb-6 border rounded-lg p-8 bg-gray-100 text-gray-500">
          <p>Image could not be generated.</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button 
          onClick={onTryAnother}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
        >
          Try Another Item
        </button>
        <button 
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          Start Over
        </button>
      </div>

      <div className="mt-8 flex justify-center space-x-4">
        <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5" /></svg>
            <span className="sr-only">Zoom</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            <span className="sr-only">Save</span>
        </button>
        <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
            <span className="sr-only">Share</span>
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
