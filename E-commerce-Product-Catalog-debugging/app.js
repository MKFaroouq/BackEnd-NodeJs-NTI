require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");
//added port in env file and used here
const port = process.env.PORT || 3000;
const app = express();
app.use(express.json());



//from promise to async await
async function main(){
  try{
    //get mongo uri from env file and connect to db
      await mongoose.connect(process.env.MONGO_URI)
      console.log("DB Connected")
      }catch(err){
          console.log(err)
      } 
}
//call main function to connect to db
main();
app.use("/api", productRoutes);

app.listen(port, () => console.log(`Server Running on port ${port}`));
