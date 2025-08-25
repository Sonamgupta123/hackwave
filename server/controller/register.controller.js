import '../model/connection.js';
import url from 'url';
import rs from 'randomstring';
import jwt from 'jsonwebtoken';
import registerSchemaModel from '../model/register.model.js';
// import sendMail from './email.controller.js';


export var save =async(req,res)=>{
    var registerList = await registerSchemaModel.find();
    // console.log(donorList);
    var len = registerList.length;
    
    var _id = (len==0)?1:registerList[len-1]._id+1;

    var registerDetail = req.body;
   // console.log(donorDetail);
    registerDetail ={...registerDetail,"_id":_id,"role":"user","status":0,"info":Date()};
    //console.log(donorDetail);
    try{
     
     const users = await registerSchemaModel.create(registerDetail)
    //  sendMail(users.email,users.password);
    res.status(201).json({ success: true,
  message: "Resource created successfully"});
    }

catch(err){
  console.log(err)
    res.status(500).json({ success: false,
  message: "Something went wrong"});
}
}

export const update = async(req,res)=>{
   
     var condition_obj = req.body.condition_obj;
   //console.log(condition_obj);
   var user = await registerSchemaModel.findOne(condition_obj);
   // console.log(donor);
  if(user){
          var update_user = await registerSchemaModel.updateOne(
  req.body.condition_obj,
  { $set: req.body.content_obj }
);
        if(update_user){
             res.status(200).json({"result":"updated successfully"});
         }
    else{
          res.status(500).json({"result":"not updated successfully"});
          }
 }
    else{
     res.status(404).json({"result":"user not found in database"});
    }
}
export const deleteuser = async(req,res)=>{
    var user = await registerSchemaModel.findOne(req.body);
    //console.log(donor);
    if(user){
        var delete_user = await registerSchemaModel.deleteOne((req.body));
        if(delete_user){
            res.status(200).json({"result":"user  deleted successfully"});
        }
        else{
            res.status(500).json({"result":"user not deleted successfully"});
        }
        }
    
    else{
         res.status(404).json({"result":"user not found in database"});
    }
}
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await registerSchemaModel.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      user
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
