import { Router } from 'express';
import { Person } from '../../models/person.js';

const personRouter = Router();


// create document
personRouter.post('', async (req, res) => {
  const data = req.body;  //request body contain the person data


  // create a new person document  using the mongoose model
  const newperson = new Person(data);

  // save a new person in databse

  try {
    const savedperson = await newperson.save()
    console.log("data saved")
    res.status(200).json(savedperson)
  } catch (error) {
    console.log(error)
    res.status(500).json("intrenal server error")
  }

})


// GET DATA
personRouter.get("/:worktype",async(req,res)=>{
  try{
    const worktype=req.params.worktype;
    if(worktype=='chef' || worktype=='waiter' || worktype=='manager'){
      const data=await Person.find({work:worktype})
      console.log("data fatched")
      res.status(201).json(data)
    }else{
      res.status(404).json("invalid work type")
    }
  }catch(err){
    res.status(500).json({err:"internal server error here"})
  }
})

// UPDATE

personRouter.put("/:id",async(req,res)=>{
  try{
    const id=req.params.id;

    const data=req.body;

    const updatedPerson=await Person.findByIdAndUpdate(
      id,data,{new:true} //this return a updated  data
    )

    if(!updatedPerson){
      res.status(404).json({message:"person not found"})
    }
    res.status(200).json(updatedPerson)

  }catch(err){
    console.log(err)
    res.status(500).json({
      message:"internal server error",
      error:err.message
    })
  }
})

personRouter.delete("/:id",async(req,res)=>{
  try{
    const deletedId=req.params.id;

    const response=await Person.findByIdAndDelete(deletedId)
    if(!response){
       return  res.status(200).json({error:"person not found"})
    }

    console.log("data deleted successfully")

    res.status(200).json({message:"data deleted"})
  }catch(err){
    console.log(err)
    res.status(500).json({error:"internel server error"})
  }
})


// hellow ram
export default personRouter;