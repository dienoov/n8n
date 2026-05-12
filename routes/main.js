import { Router } from "express"
const mainRouter = Router()

/** import all controllers */
import * as controller from '../controllers/mainController.js'

mainRouter.route('/login').post(controller.loginVerify)

export default mainRouter