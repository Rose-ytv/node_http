const http = require("http");
const fs = require("fs");
const path = require("path");
const hostname = "127.0.0.1";
const port = 3000;

//creer un serveur 
const server = http.createServer((req, res) => {

    // console.log(req.headers);
    console.log("Request for" + req.method + " " + req.url);
    if(req.method == "GET"){
        // definir le path vers le dossier public
        let fileUrl;
        if(req.url === "/") fileUrl = "/index.html";
        else if (req.url === "/toto") fileUrl = "/toto.html";
        else fileUrl = req.url;

        let filePath = path.resolve("./public" + fileUrl);

        // Verifier s'il s'agit d'un fichier html
        const fileExt = path.extname(filePath);
        if (fileExt === ".html") {
            fs.exists(filePath, (exists)=>{
                if(!exists){
                    res.statusCode = 404;
                    res.setHeader("Content-Type", "text/html");
                    res.end("<h1>404 Not Found : " + fileUrl + " not exists </h1>");
                    return;

                }
            });
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html");
            fs.createReadStream(filePath).pipe(res);
        } else {
            res.statusCode = 404;
            res.setHeader("Content-Type", "text/html");
            res.end("<h1>404 Not found : " + fileUrl + " not a HTML file</h1>");
            return;
        }
    }else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html");
        res.end("<h1>404 Not Found : " + req.method + "not supported </h1>" );
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});