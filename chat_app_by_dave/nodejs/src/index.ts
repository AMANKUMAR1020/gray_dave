
const { createServer } = require('node:http');
const {mainGet:getFunction, mainPost:postFunction}  = require('./routes/index');
const {fetchGithubRepoReadme:getStream} = require('./routes/nodestream');
const {wss:websocketServer} = require('./socket/server');
const {print:printNew} = require('./routes/console');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer(async (req:any, res:any)=>{
    res.StatusCode = 200,
    res.setHeader('Content-Type', 'text/plain');
    if(req.url === '/get'){
        await getFunction();
        res.end('Get request successful\n');
    }else if(req.url === '/post'){
        await postFunction();
        res.end('Get post successful\n');
    }else if(req.url === '/stream'){
        await getStream('nodejs', 'node');
        res.end('Stream request successful\n');
    }else if(req.url === '/ws'){
        websocketServer();
        res.end('WebSocket server running\n');
    }else if(req.url === '/print'){
        printNew();
        res.end('Console printed\n');
    }else{
        res.end('hellow world\n');
    }
})

server.listen(port, hostname, ()=>{
    console.log(`Server running at http://${hostname}:${port}/`);
});










// //console.log("Hello from Node.js TypeScript index file");


// const { createServer } = require('node:http');
// const {mainGet:getFunction, mainPost:postFunction}  = require('./routes/index');
// const hostname = '127.0.0.1';
// const port = 3000;

// getFunction();

// const server = createServer((req:any, res:any)=>{
//     res.StatusCode = 200,//statusCode property to 200, to indicate a successful response.
//     res.setHeader('Content-Type', 'text/plain');//set the Content-Type header of the response to text/plain, indicating that the response body will contain plain text.
//     res.end('hellow world\n');//close the program.
// })

// server.listen(port, hostname, ()=>{
//     console.log(`Server running at http://${hostname}:${port}/`);
// });