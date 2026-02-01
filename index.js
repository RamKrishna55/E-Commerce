if(process.env.NODE_ENV !=='production'){
    require('dotenv').config(); 
}

const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const seedDB = require('./seed');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override');
const flash = require('connect-flash');
const session = require('express-session');
const passport=require('passport');
const LocalStrategy=require('passport-local');
const User=require('./models/User');

const productRoutes = require('./routes/product');
const reviewRoutes = require('./routes/review');
const authRoutes=require('./routes/auth');
const cartRoutes=require('./routes/cart');
const productApi=require('./routes/api/productapi');

const dbURL=process.env.dbURL||'mongodb://127.0.0.1:27017/shopping'


mongoose.set('strictQuery',true);
mongoose.connect(dbURL)
    .then(() => {
        console.log("DB connected successfully");
    })
    .catch((err) => {
        console.log("DB error");
        console.log(err);
    });

// Session middleware
let configSession = session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie:{
        httpOnly:true,
        expires:Date.now()+24*7*60*60*1000,
        maxAge:24*7*60*60*1000
    }
});

app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // View folder
app.use(express.static(path.join(__dirname, 'public'))); // Public folder
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(configSession); // Use session middleware 
app.use(flash());
app.use(productApi);
app.use(passport.initialize());
app.use(passport.session());


app.use((req, res, next) => {
    res.locals.currentUser=req.user;
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error'); //  `res.locals.error` instead of `res.local.error`
    next();
});


// PASSPORT 
passport.use(new LocalStrategy(User.authenticate()));

//for authentication
passport.serializeUser((user, done) => {
    done(null, user.id);  // Store user ID in session
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});


// Seeding database
// seedDB();



app.use(productRoutes); // So that incoming request ke liye path
app.use(reviewRoutes);
app.use(authRoutes);
app.use(cartRoutes);

app.listen(8080, () => {
    console.log("Server connected at port 8080");
});
