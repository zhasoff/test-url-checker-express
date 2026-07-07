import { randomUUID } from "crypto";
import { JobInterface } from "../interfaces/JobInterface.ts";

class Job {
  private jobs: Map<string, JobInterface> = new Map();

  create(urls: string[]) {
    const job: JobInterface = {
      id: randomUUID(),
      status: "pending",
      createdAt: new Date().toISOString(),
      urls: urls.map((url) => ({ url, status: "pending" })),
    };
    this.jobs.set(job.id, job);
    return job;
  }

  findAll() {
    return Array.from(this.jobs.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  findById(id: string) {
    return this.jobs.get(id);
  }
}

export default new Job();
