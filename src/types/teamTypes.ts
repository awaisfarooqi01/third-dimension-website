
export interface TeamMember {
    id: string | null;
    name: string;
    role: string;
    description: string;
    image: string;
    order: number;
    imageFile?: File | null;
  }