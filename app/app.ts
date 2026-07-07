import "dotenv/config";
import app, { handelAppError } from "./server.ts";

const port = process.env.PORT || 3001;

const start = async () => {
  handelAppError();

  app.listen(port, () => {
    console.log(`Запущен: http://localhost:${port}`);
  });
};

start();
