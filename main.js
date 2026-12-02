// #region part1
// 1. Write a function that logs the current file path and directory. (0.5 Grade) • Output Example: {File: “/home/user/project/index.js”, Dir: “/home/user/project”}

// const path = require("node:path");

// function fileinfo() {
//   const file = __filename;
//   const dir = path.dirname(__filename);
//   console.log(`{File: "${file}", Dir: "${dir}"}`);
// }

// fileinfo();

// #endregion

// #region part1
// 2. Write a function that takes a file path and returns its file name. (0.5 Grade) • Input Example: /user/files/report.pdf • Output Example: "report.pdf "

// const path = require("node:path");

// function filename(filePath) {
//   return path.basename(filePath);
// }
// const result = filename("/user/files/report.pdf");
// console.log(result);

// #endregion

// #region part1
// 3. Write a function that builds a path from an object (0.5 Grade) • Input Example: { dir: "/folder", name: "app", ext: ".js"} • Output Example: “/folder/app.js

// const path = require("node:path");

// const file = { dir: "/folder", name: "app", ext: ".js" };

// function buildPath(obj) {
//   return path.join(obj.dir, obj.name + obj.ext);
// }

// console.log(buildPath(file));

// #endregion

// #region part1
// Write a function that returns the file extension from a given file path. (0.5 Grade) • Input Example: /docs/readme.md" • Output Example: “.md”
// const path = require("node:path");

// function extension(filePath) {
//   return path.extname(filePath);
// }

// console.log(extension("/docs/readme.md"));

// #endregion

// #region part1
// 5. Write a function that parses a given path and returns its name and ext. (0.5 Grade) • Input Example: /home/app/main.js • Output Example: { Name: “main”, Ext: “.js” }

// const path = require("node:path");

// function test(input) {
//   const result = path.parse(input);

//   return {
//     name: result.name,
//     ext: result.ext,
//   };
// }

// console.log(test("/home/app/main.js"));

// #endregion

// #region part1
// Write a function that checks whether a given path is absolute. (0.5 Grade) • Input Example: /home/user/file.txt • Output Example: true
// const path = require("node:path");

// function test(input) {
//   return path.isAbsolute(input);
// }
// console.log(test("/home/user/file.txt"));

// #endregion

// #region part1
// 7. Write a function that joins multiple segments (0.5 Grade) • Input: "src", "components", "App.js" • Output Example: src/components/App.js

// const path = require("node:path");

// function test(a, b, c) {
//   return path.join(a, b, c);
// }
// console.log(test("src", "components", "App.js"));

// #endregion

// #region part1
// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade) • Input Example: ./index.js • Output Example: /home/user/project/src/index.js
// const path = require("node:path");

// function test(input) {
//   return path.resolve(input);
// }

// console.log(test("./index.js"));
// #endregion

// #region part1
// 9. Write a function that joins two paths. (0.5 Grade) • Input Example: /folder1, folder2/file.txt • Output Example: /folder1/folder2/file.txt

// const path = require("node:path");

// function test(a, b) {
//   return path.join(a, b);
// }
// console.log(test("/folder1", "folder2/file.txt"));

// #endregion

// #region part1
// 10. Write a function that deletes a file asynchronously. (0.5 Grade) • Input Example: /path/to/file.txt • Output Example: The file.txt is deleted.
// const { log } = require("node:console");
// const fs = require("node:fs");

// function test(filePath) {
//   fs.unlink("filepath", (err) => {
//     if (err) {
//       console.log(err.message);

//       return;
//     }
//     console.log("The file.txt is deleted.");
//   });
// }

// test("/path/to/file.txt ");

// #endregion

// #region part1
// 11. Write a function that creates a folder synchronously. (0.5 Grade) • Output Example: “Success”
// const fs = require("node:fs");

// function test(folderPath) {
//   fs.mkdirSync(folderPath);
//   return "Success";
// }

// console.log(test("./myFolder"));

// #endregion

// #region part1
// Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade) • Output Example: Welcome event triggered!
// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });

// emitter.emit("start");
// #endregion

// #region part1
// 13. Emit a custom "login" event with a username parameter. (0.5 Grade) • Input Example: "Ahmed" • Output Example: “User logged in: Ahmed”
// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("login", (name) => {
//   console.log(`“User logged in:${name}” `);
// });

// emitter.emit("login", "ahmed");
// #endregion

// #region part1
// 14. Read a file synchronously and log its contents. (0.5 Grade) • Input Example: "./notes.txt" • Output Example: the file content => “This is a note.”
// const fs = require("node:fs");

// function test(filePath) {
//   const content = fs.readFileSync(filePath, "utf-8");
//   console.log(content);
// }

// test("./notes.txt");
// #endregion

// #region part1
// 15. Write asynchronously to a file. (0.5 Grade) • Input: path: "./async.txt", content: "Async save"
// const fs = require("node:fs");

// function test(filePath, content) {
//   fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       console.log(err.message);
//       return;
//     }

//     console.log("File saved successfully!");
//   });
// }

// test("./async.txt", "Async save");
// #endregion

// #region part1
// 16. Check if a directory exists. (0.5 Grade) • Input Example: "./notes.txt" • Output Example: true
// const fs = require("node:fs");

// function test(folderPath) {
//   return fs.existsSync(folderPath);
// }

// console.log(test("./myFolder"));
// #endregion

// #region part1
// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade) • Output Example: {Platform: “win32”, Arch: “x64”}
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// #endregion

// #region part1
// 18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade) • Input Example: "./big.txt" • Output Example: log each chunk

// const fs = require("node:fs");

// function test(filePath) {
//   const stream = fs.createReadStream(filePath, "utf8");

//   stream.on("data", (chunk) => {
//     console.log(chunk);
//   });

//   stream.on("error", (err) => {
//     console.log(err.message);
//   });
// }

// test("./big.txt");
// #endregion

// #region part1
// 19. Use readable and writable streams to copy content from one file to another. (0.5 Grade) • Input Example: "./source.txt", "./dest.txt" • Output Example: File copied using streams
// const fs = require("node:fs");

// function test(source, destination) {
//   const readStream = fs.createReadStream("./big.txt");
//   const writeStream = fs.createWriteStream("./dest.txt");

//   readStream.pipe(writeStream);

//   writeStream.on("finish", () => {
//     console.log("File copied using streams");
//   });

//   readStream.on("error", (err) => {
//     console.log(err.message);
//   });

//   writeStream.on("error", (err) => {
//     console.log(err.message);
//   });
// }

// test("./dest.txt", "./big.txt");
// #endregion

// #region part1
// 20. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade) • Input Example: "./data.txt", "./data.txt.gz"
// ??????????????????????????????????????????????????????????????/////////////?
// #endregion
