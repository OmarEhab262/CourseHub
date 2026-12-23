import express from "express";
import fs from "node:fs";
import path from "node:path";
const port = process.env.PORT || 3000;
const app = express();

const homePage = fs.readFileSync("./src/index.html", "utf-8");

app.use(express.static("./src"));
//هنا انك بتقول ل اكسبريس انك هنا عندك ملفات استاتيك
// انت كدا بتهندل البتاع دا على مستوى الابلكيشن كله

function logger(req, res, next) {
  console.log("METHOD:", req.method, "URL:", req.url);
  next();
}
app.use(logger);

function route(endPoint, data) {
  app.get(endPoint, (req, res) => {
    res.status(200).send(data);
  });
}

route("/", homePage);

route("/about", fs.readFileSync("./src/about.html", "utf-8"));

route("/products", [
  { id: 1, title: "prod 1", price: 500 },
  { id: 2, title: "prod 2", price: 700 },
  { id: 3, title: "prod 3", price: 1500 },
]);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// app.get("/", (req, res) => {
//   console.log("METHOD: ", req.method, "URL: ", req.url);
//   // console.log("res", res);
//   res.send(homePage);
//   res.statusCode = 200;
// });
// app.get("/about", (req, res) => {
//   res.sendFile("./src/about.html", { root: path.resolve() });
//   res.statusCode = 200;
// });
// app.get("/products", (req, res) => {
//   res.send([
//     { id: 1, title: "prod 1", price: 500 },
//     { id: 2, title: "prod 2", price: 700 },
//     { id: 3, title: "prod 3", price: 1500 },
//   ]);
//   res.statusCode = 200;
// });
