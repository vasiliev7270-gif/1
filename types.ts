
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  price: string;
}

export interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
