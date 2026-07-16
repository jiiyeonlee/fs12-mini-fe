"use client";

import { useMutation } from "@tanstack/react-query";
import { checkEmailAvailability, login, signup } from "@/services/auth";

export const useSignup = () =>
  useMutation({
    mutationFn: signup,
  });

export const useLogin = () =>
  useMutation({
    mutationFn: login,
  });

export const useCheckEmail = () =>
  useMutation({
    mutationFn: checkEmailAvailability,
  });
