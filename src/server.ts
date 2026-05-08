import express, { Request, Response } from "express";
import userRoute from "./routes/userRoute";

const PORT: string = "8080";
const app = express();

app.use(express.json());

app.use("/users", userRoute);

app.listen(PORT, () => {
  console.log(`Server Run On Port ${PORT}`);
});
