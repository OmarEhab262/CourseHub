import path from "path";
import express from "express";
import { routerCourses } from "./src/routes/courses.route.js";

const app = express();

app.use(express.json());

app.use("/api/courses", routerCourses);

const publicPath = path.join(import.meta.dirname, "public");

app.use(express.static(publicPath));

export default app;
