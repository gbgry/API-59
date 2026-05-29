import http from "http";

//node http server
const server = http.createServer((req, res) => {
  res.end("hello world");
});

const PORT = 9005;

// LISTEN
server.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
  console.log(`Press CTRL+C to disconnect server`);
});

//error
server.on("error", (err) => {
  console.log(err);
  console.error("Server Error:", err.message);
  process.exit(1);
});
