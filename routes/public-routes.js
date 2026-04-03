import {Router} from "express"
import userRouter from "../modules/users/route.js"
import MenuRouter from "../modules/menu/menu.js"
const publicRouter=Router()
publicRouter.use(userRouter)
publicRouter.use(MenuRouter)
export default publicRouter