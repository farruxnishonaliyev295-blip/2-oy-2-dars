const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    const tasks = JSON.parse(fs.readFileSync("./tasks.json", "utf-8"));

    if (req.url === "/tasks") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(tasks));
    }

    else if (req.url.startsWith("/tasks/")) {
        const id = Number(req.url.split("/")[2]); 
        const found = tasks.find(task => task.id === id);

        if (found) {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(found));
        } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Task topilmadi" }));
        }
    }

    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "topilmadi" }));
    }
});

server.listen(3000, () => {
    console.log("Server 3000-portda ishlayapti...");
});