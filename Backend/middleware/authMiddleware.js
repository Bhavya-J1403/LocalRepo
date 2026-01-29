import jwt from "jsonwebtoken";
const SECRET = "jwt_secret_key";

export default function(req,resp,next){
    try{
        const token = req.cookies.token;
    if(!token) return resp.status(401).json('Unauthorised');


    const decoded = jwt.verify(token,SECRET);
    req.userId = decoded.id
;
next()
}catch(error)
{
    return resp.status(401).json({ message:" invalid or expired token "});
}

    }