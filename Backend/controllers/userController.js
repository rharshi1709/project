import User from '../model/userModel.js';


export const register = async (req,res)=>{
  try {
    const data = new User(req.body);
  const savedData = await data.save();
  res.status(201).json({
    "message":"User Register..!",
    savedData
  })
  }
  catch(err){
    console.log(err)
    res.status(400).json({
        "message":"Failed to Register User..!",
    })
  }
}
