const express= require('express')
const app=express()
require('dotenv').config()
const PORT =process.env.PORT ||5000
const morgan=require('morgan')
const cors=require('cors');
const productRoute=require('./routes/productRoutes')
const userRoute=require('./routes/userRoutes')
// const methodOverride = require('method-override');
const connectDB = require('./db/connection')
app.use(morgan('dev'))
app.use(cors())
app.use(express.json())
connectDB()
app.use('/products',productRoute)
app.use('/users', userRoute)


app.listen(PORT,()=>
{
    console.log(`server is running in port ${PORT}`)
})