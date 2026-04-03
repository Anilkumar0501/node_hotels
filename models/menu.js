import mongoose from "mongoose";

const MenuSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    taste:{
        type:String,
        enum:['sweet','spicy','sour'],
        required:true
    },
    drink:{
        type:Boolean,
        default:false
    },
    ingrediants:{
    type:[String],
    default:[]
    },
    num_sales:{
        type:Number,
        default:0,
    }
})

export const Menuitems=mongoose.model('menuitems',MenuSchema)
// export default Menuitems;