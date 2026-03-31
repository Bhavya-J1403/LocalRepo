import jwt from "jsonwebtoken";
const SECRET = "jwt_secret_key";

export default async function(req,resp,next){
    try{
        const token = req.cookies.token;
    if(!token) return resp.status(401).json('Unauthorised');


    const decoded = jwt.verify(token,SECRET);
    req.userId = decoded.id;
//     req.user = await User.findById(decoded.id).select("-password");

//     if (!req.user) {
//       return resp.status(401).json({ message: "User not found" });
//     }
// ;
next()
}catch(error)
{
    return resp.status(401).json({ message:" invalid or expired token "});
}

    }
