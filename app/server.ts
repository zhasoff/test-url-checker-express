import express from "express";
import cors from "cors";

import JobRoutes from "../app/components/job/routes/JobRoutes.ts";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/jobs", JobRoutes);

export const handelAppError = () => {
  app.use(function (req: any, res: any, next: any) {
    res.status(404).send("Не найдено");
  });

  app.use(function (err: any, req: any, res: any, next: any) {
    console.error(err.stack);
    res.status(500).send("Сломалось!");
  });
};

export default app;
