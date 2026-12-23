import path from "path";
import express from "express";
import { routerCourses } from "./src/routes/courses.route.js";

const app = express();

app.use(express.json());

app.use("/api/courses", routerCourses);

app.use(express.static(path.join(import.meta.dirname, "src", "public")));

export default app;
