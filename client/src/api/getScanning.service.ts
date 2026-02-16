import { AxiosError } from "axios";
import { api } from "./axiosInstance.service";
import type { DomainResponse } from "../types/domain.types";

export const getDomainInfo = async (
  domain: string,
): Promise<DomainResponse> => {
  return await api
    .get<DomainResponse>("/api/scan", {
      params: { domain },
    })
    .then((res) => res.data)
    .catch((err: AxiosError<{ detail: string }>) => {
      const rawMessage =
        err.response?.data?.detail || "An unexpected error occurred";
      
      const cleanMessage = rawMessage.replace(/^\d{3}:\s*/, "");

      throw new Error(cleanMessage);
    });
};
