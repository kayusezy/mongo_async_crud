const { format } = require('date-fns')
const {v4: uuid } = require('uuid')
const fs = require('fs')
const path = require('path')
const fsPromises = require('fs').promises


const data = async(message, logName) =>{
    const date = `${format( new Date(), 'yyyyMMdd\thh:mm:ss')}`
    const logItems = `${date}\t${uuid()}\t${message}\n`
    console.log(logItems)

    try{
        if(!fs.existsSync(path.join(__dirname, '..' , 'log'))){
            await fsPromises.mkdir((path.join(__dirname,'..' , 'log')))
        }
        await fsPromises.appendFile(path.join(__dirname, '..' , 'log', logName), logItems)
        // done with my work
    } catch(err){
        console.log(err)
    }
}

const logger = (req, res, next) => {
    data(`${req.method}\t${req.headers.origin}\t${req.url}`, 'reqLog.txt');
    console.log(`${req.method} ${req.url}`);
    next()

}

async function hello() {
    return  "Hi! lov";
}

console.log(hello()); 


module.exports = {logger, data}
