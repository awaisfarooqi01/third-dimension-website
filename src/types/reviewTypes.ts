export interface ClientReview {
    id: string | null;
    name: string;
    image: string;
    description: string;
    points: number;
    imageFile?: File | null;
  }