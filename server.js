require('dotenv').config();
const path = require('path')
const express = require('express')
const cors = require('cors')
const {logger} = require('./middleware/logEvent')
const corOptions = require('./config/corsOptions')
const errorHandler = require('./middleware/errLogMessage')
const cookieParser = require('cookie-parser')
const connectDB = require('./config/dbConn')
const verifyJWT = require('./middleware/verityJWT');
const { default: mongoose } = require('mongoose');
const App = express()
const PORT = process.env.PORT || 3600

// connect to Db
connectDB()

// custom middleware
App.use(logger)

// cookie-parser 
App.use(cookieParser());

// cros origin resource sharing 
App.use(cors(corOptions))

//builtin middleware to handle urlencoded data
// in other words, for forms 
//'content type':  Application/x-wwww-form-urlencoded
App.use(express.urlencoded({extended: true}))

//built-in middleware for json
App.use(express.json())

//server static file 
App.use('/',express.static(path.join(__dirname, '/public')))
App.use('/subdir', express.static(path.join(__dirname, 'public')))

// routes
App.use('/', require('./routes/root'));
App.use('/register', require('./routes/register'));
App.use('/auth', require('./routes/auth'));
App.use('/refresh', require('./routes/refresh.js'));
App.use('/logout', require('./routes/logout.js'));
App.use('/subdir', require('./routes/sbdir'));

App.use(verifyJWT)
App.use('/employees', require('./routes/api/employees'))


App.get(/hello(.html)?/, (req, res, next) => {
    console.log('generating the server')
    next()
}, (req, res) =>{
    res.send('hello world!!!')
})

const one = (req, res, next) => {
    console.log('one')
    next()
}
const two = (req, res, next) => {
    console.log('two')
    next()
}
const three = (req, res) => {
    console.log('three')
    res.send('finshed!!')
}

App.get(/chain(.html)?/, ([one, two, three]) )
App.all(/.*/, (req, res) => {
    res.status(404);
    if(req.accepts('html')){
        res.sendFile(path.join(__dirname, 'view', '404.html'))
    }else if(req.accepts('json')){
        res.json({error: '404 not found'})
    }else{
        res.type('txt').send('404 not found')
    }
    
    
})

App.use(errorHandler)



// 404 route MUST be last
// App.use((req, res) => {
//     res.status(404).sendFile(path.join(__dirname, 'view', '404.html'));
// });


mongoose.connection.once('open', () => {
    console.log('connected to MongoDB');
    App.listen(PORT, () => console.log(`server is running on port ${PORT}`));
})
