const http = require('http')
const fs = require('fs')
const path = require('path')
const fspromises = require('fs').promises
const data = require("./logEvent");
const eventEmiters = require('events');
const { zstdCompress } = require('zlib');
const { url } = require('inspector');
const { json } = require('stream/consumers');
const { log } = require('console');


class Emitter extends eventEmiters {}
const myEmitter = new Emitter()

myEmitter.on('log', (message, fileName) => data(message, fileName))


//     myEmitter.emit('log', 'log event listener')
const PORT = process.env.PORT || 3600

const serverFile = async (filePath, contentType, response) => {
    try{
        const rawData = await fspromises.readFile( 
            filePath,
            !contentType.includes('image') ? 'utf8' : ''
        
        );
        const data = contentType === 'application/json' 
            ? JSON.parse(rawData)
            : rawData
        response.writeHead(
            filePath.includes('404.html') ? 400 : 200, 
            { 'Content-Type': contentType }
        );
        response.end(
           contentType === 'application/json' 
           ? JSON.stringify(data)
           : data 
        )

    }catch (err){
        console.log(err)
        myEmitter.emit('log', `${err.name}: ${err.message} ` , 'errlog.txt')
        response.statusCode = 500
        response.end()
    }
}

const server = http.createServer((req, res) => {
    console.log(req.url, req.method)
    myEmitter.emit('log', `${req.url}: ${req.method} ` , 'reqlog.txt')

    //  methode 1

    // let path;
    // if(req.url === '/' || req.url === 'index.html') {
    //     res.statusCode = 200
    //     res.hasHeader('content header', 'text/html')
    //     path = path.join(__dirname, 'view', 'index.html')
    //     fs.readFile(path, 'utf8', (err, data) => {
    //         res.end(data)
    //     })
    // }

    // metode 2

    // switch (req.url) {
    //     case '/':

    //     res.statusCode = 200
    //     res.hasHeader('content header', 'text/html')
    //     path = path.join(__dirname, 'view', 'index.html')
    //     fs.readFile(path, 'utf8', (err, data) => {
    //         res.end(data)
    //     })
            
    //     break;
    // }

    const extension = path.extname(req.url)

    let contentType ;

    switch (extension) {
        case '.css':
            contentType = 'text/css'  
            break;
        case '.json':
            contentType = 'application/json'  
            break;
        case '.png':
            contentType = 'image/png'  
            break;
        case '.js':
            contentType = 'text/javascript'  
            break;
        case '.html':
            contentType = 'text/html'  
            break;
        case '.txt':
            contentType = 'text/plain'  
            break;
        case '.jpg':
            contentType = 'text/jpeg'  
            break;                        
        default:
            contentType = 'text/html'
            break;
    }
    
    let filePath = 

    contentType === 'text/html' &&  req.url === '/'
        ? path.join(__dirname, 'view', 'index.html')
        : contentType === 'text/html' && req.url.slice(-1) === '/'
            ? path.join(__dirname, 'view', req.url, 'index.html')
            : contentType === 'text/html' 
                ? path.join(__dirname, 'view', req.url)
                : path.join(__dirname, req.url);

    if(!extension && req.url.slice(-1) !=='/') filePath += '.html'; 
    const fileexist = fs.existsSync(filePath) 
    
    if (fileexist){
        serverFile(filePath, contentType, res)

    }else{
        // console.log(path.parse(filePath))
        switch (path.parse(filePath).base) {
            case 'old-page.html':
                res.writeHead(301, {'location': '/new-page.html'})
                res.end()
                break;
            case 'www-page.html':
                res.writeHead(301, {'location':'/'})
                res.end()
                break;
            default:
                serverFile(path.join(__dirname, 'view', '404.html'), 'text/html', res)
                break;
        }
    }
})


server.listen(PORT, () => console.log(`server is running on port ${PORT}`))