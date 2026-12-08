const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req,res)=>{
    const filePath = path.join(__dirname,
        req.url === "/" ? "index.html" : `${req.url}.html`); 
    
    fs.readFile(filePath,(err,content)=>{
        err ? (
            res.writeHead(404, {"Content-Type" : "text/html"}),
            res.end("<h1>404 Page Not Found!</h1>","utf-8")
        ) : (
            res.writeHead(200, {"Content-Type" : "text/html"}),
            res.end(content,"utf-8")
        )
    });

});

server.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${3000}`);
})