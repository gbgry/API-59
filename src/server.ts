import http from "http";
import app from "./app";

//node http server
const server = http.createServer(app);

const PORT = process.env.PORT || 9005
// const HOST= "127.0.0.1"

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
