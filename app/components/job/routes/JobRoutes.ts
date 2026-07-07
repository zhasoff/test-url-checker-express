import { Router } from "express";
import JobController from "../controllers/JobController.ts";

const router = Router();

router
  .route("/")
  .get(JobController.getJobs)
  .post(JobController.createJob);

router
  .route("/:id")
  .get(JobController.getJob)
  .delete(JobController.cancelJob);

export default router;
