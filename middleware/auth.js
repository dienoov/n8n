import jwt from 'jsonwebtoken'
import { sendErrorResponse, sendSuccessResponse } from '../helpers/helpers.js'

export async function authenticateToken(req, res, next) {
    const token =
        req.cookies?.jwt ||
        (req.headers["authorization"] && req.headers["authorization"].split(" ")[1])

    // Check if the token is not provided
    if (!token) {
        return sendErrorResponse(res, 401, "Access denied | Unauthorized.")
    }

    // Verify the token
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return sendErrorResponse(res, 403, "Invalid token.")
        }
        req.user = user // Save the user info to the request object
        next() // Proceed to the next middleware or route handler
    })
}
