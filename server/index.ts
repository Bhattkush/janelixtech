import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import inquiryApp from "./inquiry-app";
import { siteHeaders } from "../shared/headers";
import { getMetadata } from "../shared/metadata";

const app = express();
const staticPath = fileURLToPath(new URL("./public/", import.meta.url));
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.set(siteHeaders);
  next();
});
app.use(inquiryApp);
app.use(express.static(staticPath, { index: false, redirect: false }));

app.get("*", (req, res) => {
  const route = req.path.replace(/\/+$/, "") || "/";
  const known = Boolean(getMetadata(route));
  const filename =
    route === "/"
      ? "index.html"
      : known
        ? route.slice(1) + ".html"
        : "404.html";
  res.status(known ? 200 : 404).sendFile(path.join(staticPath, filename));
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () =>
  console.log("Janelix Tech is available at http://localhost:" + port)
);
