const verifyroles = (...allowedrole) => {
    return (req, res, next) => {
        if(!req?.roles) return res.sendStatus(401)
        const rolesarray = [...allowedrole]
        console.log(rolesarray);
        console.log(req.roles);
        const resulte = req.roles.map(role => rolesarray.includes(role)).find(val => val === true);
        if(!resulte) return res.sendStatus(401);
        next()
    }
}
module.exports = verifyroles