import { Router } from "express"

const userRouter=Router()
// userRouter.use("/user",(req,res,next)=>{
//     console.log("this is user view")
//     return res.send("this is user view")
//     next()
// })
userRouter.get("/user/view",(req,res)=>{
    let person={
        name:"anil",
        age:34,
        gender:"male"
    }
    return  res.send(person)
})



userRouter.post('user/person',async(req,res)=>{
    const data=req.body;  //request body contain the person data


    // create a new person document  using the mongoose model
    const newperson=new person(data);

    // save a new person in databse

  try{
    const savedperson=await newperson.save()
    console.log("data saved")
    res.status(200).json(savedperson)
  }catch(error){
    console.log(error)
    res.status(500).json(error,"intrenal server error")
  }

 })
export default userRouter