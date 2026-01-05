// const jwt = require('jsonwebtoken');

// const verifyJWT = (req, res, next) => {
//     const authHeader = req.headers.authorization || req.headers.Authortzation;
//     if(!authHeader) return res.sendStatus(401);
//     console.log(authHeader);
//     const token = authHeader.split(' ')[1]
//     jwt.verify(
//         token, 
//         process.env.ACCESS_TOKEN_SECRET, 
//         (err, decoded) => {
//             if(err) return res.sendStatus(403); // invalid token
//             req.user = decoded.username;
//             req.roles = decoded.userinfo.roles;
//             next();
//         }
//     )
// }
const jwt = require('jsonwebtoken');

const verifyJWT = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader?.startsWith('Bearer ')) return res.sendStatus(401);
    console.log('Auth header:', req.headers.authorization);
    const token = authHeader.split(' ')[1];
    console.log(token)
    jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET,
        (err, decoded) => {
            if (err) return res.sendStatus(403); //invalid token
            req.user = decoded.userinfo.userName
            req.roles = decoded.userinfo.roles;
            next();
        }
    );
}

module.exports = verifyJWT