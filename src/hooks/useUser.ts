"use client";

import { useEffect } from "react";
import useUserStore from "@/stores/useUserStore";
import { toast } from "sonner";

export const useUser = () => {
  const { user, reset } = useUserStore();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      reset();
    }
  }, [reset]);

  const logout = () => {
    reset();
    window.location.href = "/";
    toast.success("Ai fost deconectat cu succes.");
  };

  return { user, logout };
};