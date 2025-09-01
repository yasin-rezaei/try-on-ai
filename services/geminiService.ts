
import { GoogleGenAI, Modality } from '@google/genai';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const performVirtualTryOn = async (
  userImageBase64: string,
  userImageMimeType: string,
  clothingImageBase64: string,
  clothingImageMimeType: string,
): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: userImageBase64,
              mimeType: userImageMimeType,
            },
          },
          {
            inlineData: {
                data: clothingImageBase64,
                mimeType: clothingImageMimeType,
            }
          },
          {
            text: 'You are an expert virtual stylist. Take the clothing item from the second image and realistically place it on the person in the first image. The output should be a photorealistic image of the person wearing the new outfit. Maintain the original background and the person\'s pose. Ensure the clothing fits naturally, with correct perspective, lighting, and shadows. Only output the final image.',
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    return null;

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to communicate with the AI model.');
  }
};
