export interface Comic {
  id: number;
  title: string;
  author: string;
  image: string;
  genre: string;
  progress?: number;
  isNew?: boolean;
  isFavorite: boolean;
  isInLibrary: boolean;
  rating: number; // 1-5 stars
  description?: string;
  pages?: string[]; // Array of image URLs representing pages
}

export interface User {
  email: string;
  avatar: string;
  username: string;
  bio?: string;
  isPro?: boolean;
}

// Data structure expected from the Flask backend
export interface FlaskData {
  email: string;
  comics: {
    title: string;
    author: string;
    image: string;
  }[];
}

export type ViewState = 'dashboard' | 'library' | 'favorites' | 'collections' | 'settings';

declare global {
  interface Window {
    FLASK_DATA: FlaskData;
  }
}
