import express from "express"

// import { uniq } from "lodash"
import mongoose from "mongoose"

const personSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    work:{
        type:String,
        enum:["chef",'waiter','manager'],
        required:true
    },
    mobile:{
        type:Number,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    address:{
        
        type:String,

    },
    salary:{
        type:Number,
        required:true
    }
})


// create person model
export const Person=mongoose.model('person',personSchema)
