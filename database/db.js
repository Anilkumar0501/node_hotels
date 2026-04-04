import mongoose from "mongoose"
// Define mongodb connection URL

// const mongoURL='mongodb://localhost:27017/hotels'   //hotels is a database
// const mongoURL='mongodb+srv://4nonymouscode_db_user:eYXnPTfIBFpfZJ9X@hotels.wpg0ey9.mongodb.net/'   //hotels is a database

const mongoURL='mongodb+srv://4nonymouscode_db_user:eYXnPTfIBFpfZJ9X@cluster0.wpg0ey9.mongodb.net/'
// setup mongodb connection   ???  Connection object maintain krta hai
mongoose.connect(mongoURL)

// Mongoose  maintain a default connection object  repersent the mongodb connection

const db=mongoose.connection;

// Define Event listener

db.on('connected',()=>{
    console.log("connected to mongodb server")
});
db.on('error',(error)=>{
console.log('mongodb connect error',error)
});

db.on('disconnected',()=>{
    console.log('mongodb disconnected')
})

//  Export the Database Connection to anil

export default db;







