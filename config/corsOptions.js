const allowedorigin = require('./allowedOrigin')
const corOptions = {
    origin: (origin, callback) => {
        
        if(allowedorigin.indexOf(origin) !== -1 || !origin) {
            callback(null, true)
        }else {
            callback(new Error('not allowed by cors'))
        }
    }, 
    optionsSuccessStatus: 200

}

module.exports = corOptions