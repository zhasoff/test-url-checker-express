import { Request, Response } from "express";
import jobService from "../services/JobService.ts";

const isValidUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

class JobController {
  createJob(req: Request, res: Response) {
    const { urls } = req.body;

    if (!Array.isArray(urls) || urls.length === 0)
      return res.status(400).json({ message: "Поле urls должно быть непустым массивом" });

    const invalid = urls.filter((url) => typeof url !== "string" || !isValidUrl(url));
    if (invalid.length > 0)
      return res.status(400).json({ message: "Некорректные URL", urls: invalid });

    const job = jobService.createJob(urls);
    return res.status(201).json({ jobId: job.id });
  }

  getJobs(req: Request, res: Response) {
    const jobs = jobService.getJobs();
    return res.json(jobs);
  }

  getJob(req: Request, res: Response) {
    const { id } = req.params;
    const job = jobService.getJob(id);
    if (!job)
      return res.status(404).json({ message: "Задание не найдено" });
    return res.json(job);
  }

  cancelJob(req: Request, res: Response) {
    const { id } = req.params;
    const job = jobService.cancelJob(id);
    if (!job)
      return res.status(404).json({ message: "Задание не найдено" });
    return res.json(job);
  }
}

export default new JobController();
