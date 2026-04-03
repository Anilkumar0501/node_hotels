import { Router } from "express";

import {Menuitems} from '../../models/menu.js'

const MenuRouter=Router();

MenuRouter.post("/menu",async(req,res)=>{
    const menuData=req.body

    const newMenu= new Menuitems(menuData)

    try{
        const savedMenu= await newMenu.save();
        console.log("menu saved")
        res.status(201).json(savedMenu)
    }catch(err){
        console.log(err)
        console.log(" menu error")
        res.status(500).json({message:"internal server error"})
    }
})

export default MenuRouter;