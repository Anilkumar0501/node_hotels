 import  { Router } from "express";
import postRouter from "../modules/posts/route.js"
import personRouter from "../modules/person/person.js";
const privateRouter=Router()

privateRouter.use("/posts",postRouter)
privateRouter.use("/person",personRouter)
 export default privateRouter