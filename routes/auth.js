const express= require('express');
const User = require('../models/User');
const passport = require('passport');
const router = express.Router()//mini instance

//to show the sign up form
router.get('/register',(req,res)=>{
    res.render('auth/signup');
})


// to actually wants to register the user in ur DB 
router.post('/register',async (req,res)=>{
    try{
        let {username,email,password,role}=req.body;
        //we creating new user with the help of user
        const user=new User({email,username,role});
        const newUser=await User.register(user,password)//regisater is a static method so we can directly apply it in schema and model.
        // res.redirect('/login');
        req.login(newUser,function(err){
        if(err){return next(err)}
        req.flash('success','welcome!!,you are register succesfully');
        return res.redirect('/products');
    })
    }
    catch(e){
        req.flash('error',e.message);
        return res.redirect('/signup')
    }
})

//to get login form
router.get('/login',(req,res)=>{
    res.render('auth/login');
})

//to actually log in via DB.
router.post('/login',
    passport.authenticate('local', { 
        failureRedirect: '/login' }),
    (req,res)=>{
        req.flash('success','welcome back!'); 
        res.redirect('/products');
    })

//logout
//there's a direct method for logout .. and it always work in call back function...

router.get('/logout',(req,res)=>{
    ()=>{
        req.logout();   
    }
    req.flash('success','Sayōnara,see you again');
    res.redirect('/login');
})
module.exports=router;