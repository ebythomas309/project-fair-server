const jwt = require('jsonwebtoken')

const jwtMiddleware = (req,res,next)=>{
console.log("inside jwtMiddleware");


// logic authorise user
const token = req.headers["authorization"].split(" ")[1]
console.log(token);
if(token){
    //verify
    try{
    const jwtResponse = jwt.verify(token,process.env.JWTPASSWORD)
    console.log(jwtResponse);
    req.userId = jwtResponse.userId || jwtResponse._id;
    next()
    }catch(err){
        res.status(404).json("authorisation failed... please login!!!")
    }
}else{
    res.status(404).json("authorisation failed... token is Missing!!!")
}

}

module.exports = jwtMiddleware