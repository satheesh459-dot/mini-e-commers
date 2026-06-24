const jwt = require("jsonwebtoken");

const authMiddleware = async (
    req,
    res,
    next
) => {

    try {

        const token =
            req.header("Authorization");

        if (!token) {

            return res.status(401).json({

                success: false,

                message:
                    "Access Denied. No Token Provided"

            });

        }

        const cleanToken =
            token.replace("Bearer ", "");

        const verified =
            jwt.verify(
                cleanToken,
                "SASU_SECRET_KEY"
            );

        req.user = verified;

        next();

    } catch (error) {

        return res.status(401).json({

            success: false,

            message:
                "Invalid or Expired Token"

        });

    }

};

module.exports =
    authMiddleware;