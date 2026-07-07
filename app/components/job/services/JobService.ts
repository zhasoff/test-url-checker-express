import JobModel from "../models/Job.ts";
import { JobInterface, JobShortInterface, UrlCheckInterface } from "../interfaces/JobInterface.ts";

const MAX_CONCURRENT = 5;
const REQUEST_TIMEOUT = 10000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class JobService {
  createJob(urls: string[]) {
    const job = JobModel.create(urls);
    this.processJob(job);
    return job;
  }

  getJobs(): JobShortInterface[] {
    return JobModel.findAll().map((job) => ({
      id: job.id,
      createdAt: job.createdAt,
      status: job.status,
      total: job.urls.length,
      success: job.urls.filter((item) => item.status === "success").length,
      error: job.urls.filter((item) => item.status === "error").length,
    }));
  }

  getJob(id: string) {
    return JobModel.findById(id);
  }

  cancelJob(id: string) {
    const job = JobModel.findById(id);
    if (!job) return null;

    if (job.status === "completed" || job.status === "cancelled" || job.status === "failed") {
      return job;
    }

    job.status = "cancelled";
    job.urls.forEach((item) => {
      if (item.status === "pending") {
        item.status = "cancelled";
      }
    });
    return job;
  }

  private async processJob(job: JobInterface) {
    try {
      job.status = "in_progress";

      let index = 0;
      const worker = async () => {
        while (index < job.urls.length) {
          const item = job.urls[index];
          index += 1;
          if (job.status === "cancelled" || item.status !== "pending") continue;
          await this.checkUrl(item);
        }
      };

      const workers = Array.from(
        { length: Math.min(MAX_CONCURRENT, job.urls.length) },
        () => worker()
      );
      await Promise.all(workers);

      if (job.status !== "cancelled") {
        job.status = "completed";
      }
    } catch (err) {
      console.log(err);
      job.status = "failed";
    }
  }

  private async checkUrl(item: UrlCheckInterface) {
    item.status = "in_progress";
    item.startedAt = new Date().toISOString();
    const started = Date.now();

    let httpStatus: number | undefined;
    let error: string | undefined;

    try {
      const response = await fetch(item.url, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      });
      httpStatus = response.status;
    } catch (err: any) {
      error = err.cause?.message || err.message || "Запрос не выполнен";
    }

    await sleep(Math.random() * 10000);

    item.finishedAt = new Date().toISOString();
    item.duration = Date.now() - started;

    if (error) {
      item.status = "error";
      item.error = error;
    } else {
      item.httpStatus = httpStatus;
      item.status = httpStatus && httpStatus < 400 ? "success" : "error";
    }
  }
}

export default new JobService();
