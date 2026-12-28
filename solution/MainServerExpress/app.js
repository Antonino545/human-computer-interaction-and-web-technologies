var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var clubRouter = require('./routes/club');
var playerRouter = require('./routes/player');
var competitionRouter = require('./routes/competition');
var gameRouter = require('./routes/game');
var app = express();
// Importa le tue router

app.use(logger('dev'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/club', clubRouter);
app.use('/player', playerRouter);
app.use('/CompetitionEur', competitionRouter);
app.use('/game', gameRouter);
app.use('/users', usersRouter);

module.exports = app;
