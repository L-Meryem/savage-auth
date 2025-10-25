// server.js

// set up ======================================================================
// get all the tools we need
var express  = require('express');
var app      = express();
var port     = process.env.PORT || 8080;
const MongoClient = require('mongodb').MongoClient
var mongoose = require('mongoose'); //easy schema, validation
var passport = require('passport');
var flash    = require('connect-flash'); //cool html msgs

var morgan       = require('morgan'); //middleware logger
var cookieParser = require('cookie-parser'); //store data on client side
var bodyParser   = require('body-parser'); //extarcts body from a post req 
//replace by
app.use(express.json()); // json -> js obj
app.use(express.urlencoded({ extended: true }));// handles data sent from form post name=Meryem&age=250 (URL-encoded form data)
//.use() middleware that runs of req
//////
var session      = require('express-session');// users' sessions stored server side? stateless? wot?
// user id as cookie
// data tied to that id on server
// req sent with that id get the user info???

var configDB = require('./config/database.js');

var db

// configuration ===============================================================
mongoose.connect(configDB.url, (err, database) => {
  if (err) return console.log(err)
  db = database
  require('./app/routes.js')(app, passport, db);
}); // connect to our database

require('./config/passport')(passport); // pass passport for configuration

// set up our express application
app.use(morgan('dev')); // log every request to the console
app.use(cookieParser()); // read cookies (needed for auth)
app.use(bodyParser.json()); // get information from html forms
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'))


app.set('view engine', 'ejs'); // set up ejs for templating

// required for passport
app.use(session({
    secret: 'rcbootcamp2021b', // session secret
    resave: true,
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session()); // persistent login sessions
app.use(flash()); // use connect-flash for flash messages stored in session


// launch ======================================================================
app.listen(port);
console.log('The magic happens on port ' + port);
