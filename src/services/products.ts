import { fetchWithAuth } from "./api";
import type { CreateProductRequest, PresignedUploadResponse, Product } from "@/types/product";

const readError = async (response: Response, fallback: string) => {
  const data = await response.json().catch(() => null);
  return data?.message || fallback;
};

export const uploadProductImage = async (file: File): Promise<string> => {
  const query = new URLSearchParams({ fileName: file.name, contentType: file.type });
  const presignedResponse = await fetchWithAuth(`/presigned-upload-url?${query}`);
  if (!presignedResponse.ok) {
    throw new Error(await readError(presignedResponse, "이미지 업로드 준비에 실패했습니다."));
  }

  const { uploadUrl, key }: PresignedUploadResponse = await presignedResponse.json();
  const uploadResponse = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadResponse.ok) throw new Error("이미지를 S3에 업로드하지 못했습니다.");
  return key;
};

export const createProduct = async (payload: CreateProductRequest): Promise<Product> => {
  const response = await fetchWithAuth("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(await readError(response, "드라마 일기 등록에 실패했습니다."));
  return response.json();
};
