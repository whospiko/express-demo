import { Router, Request, Response } from "express";

interface User {
  id: number;
  name: string;
  gender: number;
  role: string;
}

const userRoute = Router();

const user: User[] = [
  { id: 1, name: "A", gender: 1, role: "admin" },
  { id: 2, name: "B", gender: 2, role: "admin" },
];

userRoute.get("/", (req: Request, res: Response) => {
  res.status(200).json(user);
});

userRoute.patch("/update-role", (req: Request, res: Response) => {
  res.status(200).json(user);
});

userRoute.get("/profile", (req: Request, res: Response) => {
  res.status(200).json("get user profile");
});

userRoute.post("/create", (req: Request, res: Response) => {
  res.status(201).json(req.body);
});

userRoute.get("/:id", (req: Request, res: Response) => {
  res.status(200).json(req.params);
});

export default userRoute;
