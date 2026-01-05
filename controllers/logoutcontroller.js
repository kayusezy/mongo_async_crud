const User = require('../model/User');

const handleRefreshlogout = async (req, res) => {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(204);
    const refreshToken = cookies.jwt;
    // is refreshtoken in db
    const foundUser = await User.findOne({refreshToken}).exec();
    if (!foundUser) {
        res.clearCookies('jwt', {httpOnly: true, sameSite: 'None' });
        res.sendStatus(204);
    }  
    // Delete refreshToken in db
    foundUser.refreshToken = ' ';
    const result = await foundUser.save();
    console.log(result);

    res.clearCookie('jwt', { httpOnly: true, sameSite: 'None', secure: true  }); // secure true : only servers on https
    res.sendStatus(204);
}

module.exports = { handleRefreshlogout }