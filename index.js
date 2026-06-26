const http = require('http');
const sys = require('./systemInfo.js');
const url = require('url');
const listDirectory = require('./directoryInfo.js');
const readFile = require('./readingFile.js');
const searching = require('./searching.js');
const createStats = require('./stats.js');

const stats = createStats();

const server = http.createServer((req,res)=>{

    res.setHeader('Access-Control-Allow-Origin', '*'); //Without this, the React app can't talk to your API — the browser will block it.

    const parsedUrl = url.parse(req.url,true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;
    
    stats.increment();

    if (req.method === 'GET' && path === '/system') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(sys()));
    }else if(req.method === 'GET' && path === '/files'){
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const dirPath = query.dir || './';
        res.end(JSON.stringify(listDirectory(dirPath)));
    }else if(req.method === 'GET' && path === '/read'){
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(readFile(query.file)));
    }else if(req.method === 'GET' && path === '/search'){
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const filesWithReqExt = searching(query.dir,query.ext);
        res.end(JSON.stringify({filesWithSameExt:filesWithReqExt}));
    } else if (req.method === 'GET' && path === '/stats') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(stats.getStatus()));
    }else{
        res.writeHead(404,{ 'Content-Type': 'application/json'});
        res.end(JSON.stringify({error:'route not found'}));
    }

})

server.listen(3000,()=>{
    console.log("server started");
})