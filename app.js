import path from "path";
import express from "express";
import { routerCourses } from "./src/routes/courses.route.js";

const app = express();

app.use(express.json());

app.use("/api/courses", routerCourses);

app.use(express.static(path.join(import.meta.dirname, "src", "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "src", "public", "index.html"));
});
app.get("/", (req, res) => {
  res.send("CourseHub Server is Running!");
});
export default app;
