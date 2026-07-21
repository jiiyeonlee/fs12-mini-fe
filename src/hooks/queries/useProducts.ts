"use client";

import { useMutation } from "@tanstack/react-query";
import { createProduct } from "@/services/products";

export const useCreateProduct = () => useMutation({ mutationFn: createProduct });
