const User = require('../models/User')
const Note = require('../models/Note')
const asyncHandler = require('express-async-handler')
const bcrypt = require('bcrypt')

// @desc Get all users
// @route GET /users
// @access Private
const getAllUsers = asyncHandler(async (req,res)=>{
    const users = await User.find().select('-password').lean()
    if(!users?.length){
        return res.status(400).json({message:'No users found'})
    }
    res.json(users)
})

// @desc crete New a User
// @route POST /users
// @access Private
const creteNewUser = asyncHandler(async (req,res)=>{
    const {username, password, roles} = req.body

    //confirm data
    if(!username || !password || !Array.isArray(roles) || !roles.length){
        return res.status(400).json({message:'All fields are required'})
    }

    // Check for duplidates
    const duplidates = await User.findOne({username}).lean().exec()

    if(duplidates){
        return res.status(409).json({message:'Duplicate username'})
    }

    // Hash Password
    const hashedPwd = await bcrypt.hash(password,10)//salt rounds

    const userObject = {username, 'password':hashedPwd, roles}

    //Create and store new user
    const user = await User.create(userObject)
    
    if(user){// created
        res.status(201).json({message:`New user ${username} created`})
    }else{
         res.status(400).json({message:'Invalid usre data received'})
    }

})

// @desc update New a User
// @route PATCH /users
// @access Private

const updateUser = asyncHandler(async (req,res)=>{
    const {id, username, password, roles, active, } =  req.body

    //confirm data    
    if(!id || !username || !Array.isArray(roles) || !roles.length || typeof active !== 'boolean'){
        return res.status(400).json({message:'All fields are required'})
    }

    const user = await User.findById(id).exec()

    if(!user){
        return res.status(400).json({message:'User not found'})
    }

    //cheack for duplicates
    const duplicate = await User.findOneAndDelete({ username}).lean().exec()

    //Allow updates to the original user
    if(duplicate && duplicate?._id.toString() !== id){
        return res.status(409).json({message:'Duplicate username'})
    }

    user.username = username
    user.roles = roles
    user.active = active

    if(password){
        //hash password
        user.password = await bcrypt.hash(password,10)//salt rounds
    }

    const updatedUser = await user.save()

    res.json({message: `${updatedUser.username} updated`})
})
// const updateUser = asyncHandler(async (req, res) => {
//     const { id, username, password, roles, active } = req.body;
  
//     // Confirm data
//     if (!id || !username || !Array.isArray(roles) || !roles.length || typeof active !== 'boolean') {
//       return res.status(400).json({ message: 'All fields are required' });
//     }
  
//     try {
//       const user = await User.findById(id);
  
//       if (!user) {
//         return res.status(400).json({ message: 'User not found' });
//       }
  
//       // Check for duplicates
//       const duplicate = await User.findOne({ username }).lean();
  
//       // Allow updates to the original user
//       if (duplicate && duplicate._id.toString() !== id) {
//         return res.status(409).json({ message: 'Duplicate username' });
//       }
  
//       user.username = username;
//       user.roles = roles;
//       user.active = active;
  
//       if (password) {
//         // Hash password
//         user.password = await bcrypt.hash(password, 10); // Salt rounds
//       }
  
//       const updatedUser = await user.save();
  
//       res.json({ message: `${updatedUser.username} updated` });
//     } catch (error) {
//       // Handle any potential errors
//       res.status(500).json({ message: 'An error occurred while updating the user' });
//     }
//   });
  

// @desc Delete New a User
// @route DELETE /users
// @access Private
const deleteUser = asyncHandler(async (req,res)=>{
    const { id } = res.body
    
    if(!id){
        return res.status(400).json({message:'User ID Required'})
    }

    const note = await Note.findOne({user: id }).lean().exec()

    if(note){
        return res.status(400).json({message: 'User has assigned notes'})
    }

    const user =await User.findById(id).exec()

    if(!user){
        return res.status(400).json({message:'User not found'})
    }
    const result = await user.deleteOne()

    const reply = `Username ${result.username} with ID ${result._id} deleted`

    res.json(reply)
})


module.exports = {getAllUsers,creteNewUser,updateUser,deleteUser}