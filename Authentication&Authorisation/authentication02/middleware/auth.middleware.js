import jwt from "jsonwebtoken";

export const authenticatoinMiddleware = async (req, res, next) => {
  try {
    const tokenHeader = req.headers["authorization"];
    if (!tokenHeader) return next();

    if (!tokenHeader.startsWith("Bearer"))
      return res
        .status(400)
        .json({ error: "authorisation header must start with bearer" });

    const token = tokenHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (err) {
    next();
  }
};

export const ensureAuthenticated = async (req,res,next) => {
    if(!req.user) {
        return res.status(401).json({error : "You Must be Authenticated"});
    }
    next();
}


// role : ADMIN | USER
export const restrictToRole = (role) => {
    return function (req,res,next) {
        if(req.user.role !== role){
            return res.status(401).json({error : 'You are not authorised to access this resource'});
        }
        return next();
    }
}