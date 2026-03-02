import express from "express";
import fs from "fs";
import status from "express-status-monitor"; 
import zlib from "zlib";

const app = express();

app.use(status());

// Zip file creation using streams
fs.createReadStream("./sample.txt").pipe(zlib.createGzip()).pipe(fs.createWriteStream("./sample.zip"));

// read and writing to a file using streams 
app.get("/", (req, res) => {
   const readStream = fs.createReadStream("./sample.txt", "utf-8");
   readStream.on("data", (chunk) => {
     res.write(chunk);
   });

   readStream.on("end", () => {
     res.end();
   });
});


app.listen(4000, () => {
  console.log("Server is running on port 4000");
});