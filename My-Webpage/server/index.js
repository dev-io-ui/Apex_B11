const http = require("http");

const server = http.createServer((req, res)=>{
    res.end("Response sent");
});

server.listen(5000,()=>{
    console.log("Server started");
});