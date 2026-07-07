export type JobStatus = "pending" | "in_progress" | "completed" | "cancelled" | "failed";

export type UrlStatus = "pending" | "in_progress" | "success" | "error" | "cancelled";

export interface UrlCheckInterface {
  url: string;
  status: UrlStatus;
  httpStatus?: number;
  error?: string;
  startedAt?: string;
  finishedAt?: string;
  duration?: number;
}

export interface JobInterface {
  id: string;
  status: JobStatus;
  createdAt: string;
  urls: UrlCheckInterface[];
}

export interface JobShortInterface {
  id: string;
  createdAt: string;
  status: JobStatus;
  total: number;
  success: number;
  error: number;
}
