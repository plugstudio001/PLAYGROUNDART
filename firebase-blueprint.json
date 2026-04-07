export interface Painting {
  id: string;
  title: string;
  artist: string;
  price: number;
  category: 'Abstract' | 'Portrait' | 'Landscape' | 'Modern';
  imageUrls: string[];
  description: string;
}

export interface CartItem extends Painting {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
}
