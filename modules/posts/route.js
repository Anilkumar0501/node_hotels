import { Router } from "express"

const postRouter=Router()
postRouter.use("",(req,res,next)=>{
    console.log("this is post view")
    res.send("this is post view2")
    next()
})

postRouter.get("/view",(req,res)=>{
    let post={
        name:"abc",
        date:10,
        type:"media"
    }
    return  res.send(post)
})
export default postRouter