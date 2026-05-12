// helpers.js
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

/**
 * Helper function to send a successful response
 * @param {Response} res - The Express response object
 * @param {number} statusCode - HTTP status code
 * @param {Object} data - The data to send in the response
 */
export const sendSuccessResponse = (res, statusCode, data) => {
  return res.status(statusCode).json({
    success: true,
    data,
  })
}

/**
* Helper function to send an error response
* @param {Response} res - The Express response object
* @param {number} statusCode - HTTP status code
* @param {string} message - Error message
*/
export const sendErrorResponse = (res, statusCode, message) => {
  return res.status(statusCode).send({
    success: false,
    error: message,
  })
}


export const createActivityLog = async (req, message) => {
  if (req.user.role != 'API') {
    let admin_id = null
    let vendor_id = null
    let user_id = null
    if (req.user.role == 'Admin' || req.user.role == 'Superadmin') admin_id = req.user.id
    else if (req.user.role == 'Vendor') vendor_id = req.user.id
    else user_id = req.user.id

    await prisma.activityLogs.create({
      data: {
        admin_id,
        vendor_id,
        user_id,
        activity: message
      }
    })
  }
}