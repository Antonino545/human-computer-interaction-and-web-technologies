var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const database = require("./databases/database")
var clubGameRouter = require('./routes/ClubGames');
var playerValutationRouter = require('./routes/PlayerValutation');


var app = express();

app.use(logger('dev'));
app.use(express.json());


app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', clubGameRouter);
app.use('/', playerValutationRouter);

module.exports = app;
