
export enum AppScreen {
  UPLOAD,
  UPLOAD_CLOTHING,
  PROCESSING,
  RESULT,
}

export interface UserImage {
  base64: string;
  dataUrl: string;
  mimeType: string;
}
