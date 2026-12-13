// const userDB ={
//     users: require('../model/users.json'),
//     setUsers: function(data){this.users = data}
// }

// const bcrypt = require('bcrypt');

// const jwt = require('jsonwebtoken');
// require('dotenv').config();
// const fsPromises = require('fs').promises;
// const path = require('path');

// const handleLogin = async(req,res)=>{
//     const {user,pwd} = req.body;
//     if(!user || !pwd) return res.status(400).json({'message':'Username and password are required'})

//     const foundUser = userDB.users.find(person => person.username === user)
//     if(!foundUser) return res.sendStatus(401);//Unauthorrized
//     //evalute password
//     const match = await bcrypt.compare(pwd, foundUser.password);
//     if(match){
//         //create JWTs
//         const accessToken = jwt.sign(
//             {"username":foundUser.username},
//             process.env.ACCESS_TOKEN_SECRET,
//             {expiresIn:'30s'}
//         );
//         const refreshToken = jwt.sign(
//             {"username":foundUser.username},
//             process.env.REFRESH_TOKEN_SECRET,
//             {expiresIn:'1d'}
//         );
        
//         //saving refreshToken with current user
//         const otherUsers = userDB.users.filter(person => person.username !== foundUser)
//         const currentUsers = {...foundUser,refreshToken};
//         userDB.setUsers([...otherUsers,currentUsers]);
//         await fsPromises.writeFile(
//             path.join(__dirname,'..','model','user.json'),
//             JSON.stringify(userDB.users)
//         );
//         res.cookie('jwt',refreshToken,{ httpOnly:true, maxAge:24 * 60 * 60 * 1000})
//         res.json({ accessToken })// res.json({'sucess':`User ${user} is logged in! `})
//     }else{
//         res.sendStatus(401);
//     }
// }

// module.exports = {handleLogin}









const userDB ={
    users: require('../model/users.json'),
    setUsers: function(data){this.users = data}
}

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');
require('dotenv').config();
const fsPromises = require('fs').promises;
const path = require('path');

const handleLogin = async(req,res)=>{
    const {user,pwd} = req.body;
    if(!user || !pwd) return res.status(400).json({'message':'Username and password are required'})

    const foundUser = userDB.users.find(person => person.username === user)
    if(!foundUser) return res.sendStatus(401);//Unauthorrized
    //evalute password
    const match = await bcrypt.compare(pwd, foundUser.password);
    if(match){
        //create JWTs
        const accessToken = jwt.sign(
            {"username":foundUser.username},
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn:'30s'}
        );
        const refreshToken = jwt.sign(
            {"username":foundUser.username},
            process.env.REFRESH_TOKEN_SECRET,
            {expiresIn:'1d'}
        );
        
         //saving refreshToken with current user
        const otherUsers = userDB.users.filter(person => person.username !== foundUser)
        const currentUsers = {...foundUser,refreshToken};
        userDB.setUsers([...otherUsers,currentUsers]);
        await fsPromises.writeFile(
            path.join(__dirname,'..','model','user.json'),
            JSON.stringify(userDB.users)
        );
        res.cookie('jwt',refreshToken,{ httpOnly:true,sameSite:'None',secure:true, maxAge:24 * 60 * 60 * 1000})
        res.json({ accessToken })// res.json({'sucess':`User ${user} is logged in! `})
    }else{
        res.sendStatus(401);
    }
}

module.exports = {handleLogin}