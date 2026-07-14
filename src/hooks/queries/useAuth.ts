"use client";

import { useMutation } from "@tanstack/react-query";
import { login, signup } from "@/services/auth";

export const useSignup = () =>
  useMutation({
    mutationFn: signup,
  });

export const useLogin = () =>
  useMutation({
    mutationFn: login,
  });
