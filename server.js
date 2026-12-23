import path from "path";
import express from "express";
import { routerCourses } from "./src/routes/courses.route.js";

const app = express();

app.use(express.json());

app.use("/api/courses", routerCourses);

// this use static server
app.use(express.static(path.join(import.meta.dirname, "src", "public")));

// app.get("/", (req, res) => {
//   res.sendFile(path.join(import.meta.dirname, "src", "public", "index.html"));
// });
// app.get("/about", (req, res) => {
//   res.sendFile(path.join(import.meta.dirname, "src", "public", "about.html"));
// });

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
