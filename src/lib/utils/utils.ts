import { TokenResponse } from "@/types/token";
import { clsx, type ClassValue } from "clsx";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";
import { QueryClient } from "@tanstack/react-query";
import { NavigateFunction } from "react-router-dom";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Convertit une date en format "YYYY-MM-DD" selon le fuseau local
 * @param inputDate - Une chaîne ISO ou un objet Date
 * @returns Date formatée "YYYY-MM-DD"
 */
export function formatDateToYMD(inputDate: string | Date): string {
  const date = new Date(inputDate);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export const getLocalData = (key: string) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : undefined;
};

export const setLocalData = (key: string, data: unknown) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getTokens = () => {
  try {
    const accessToken: string = getLocalData("accessToken");
    const refreshToken: string = getLocalData("refreshToken");
    return { accessToken, refreshToken };
  } catch (error) {
    //console.log("error :>> ", error);
    localStorage.clear();
    return {};
  }
};

export const setTokens = (data: TokenResponse) => {
  setLocalData("refreshToken", data.refreshToken);
  setLocalData("accessToken", data.accessToken);
};

export function idGenerator(): string {
  return Math.floor(Math.random() * 1000000000).toString();
}

/**
 * Show a success toast notification
 * @param message - The success message
 */
export const showSuccessToast = (message: string) => {
  toast.success(message, {
    duration: 3000,
  });
};

/**
 * Show an error toast notification
 * @param message - The error message
 */
export const showErrorToast = (message: string) => {
  toast.error(message, {
    duration: 4000,
  });
};

/**
 * Logout function that clears query cache and local storage
 * @param queryClient - The QueryClient instance from React Query
 * @param navigate - The navigate function from React Router
 */
export const logout = (
  queryClient: QueryClient,
  navigate: NavigateFunction
) => {
  queryClient.clear();
  localStorage.clear();
  navigate("/auth", { replace: true });
};

