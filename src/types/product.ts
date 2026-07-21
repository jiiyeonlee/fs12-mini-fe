export interface CreateProductRequest {
  dramaTitle: string;
  name: string;
  price: number;
  category: string;
  s3Key: string;
  content: string;
  tags: string[];
}

export interface Product extends CreateProductRequest {
  id: number;
  userId: number;
  avgRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface PresignedUploadResponse {
  uploadUrl: string;
  key: string;
  expiresIn: number;
}
