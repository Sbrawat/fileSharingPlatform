const express = require('express');
const userRouter = require('./routes/user.routes');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const connectToDB = require('./config/db');
const cookieParser = require('cookie-parser');
connectToDB();
const indexRouter = require('./routes/index.routes')

app.set('view engine', 'ejs');

app.use(cookieParser()); //Middle to parse Cookies
app.use(express.json()); // Middleware to parse JSON data
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded data

app.use('/', indexRouter);
app.use('/user', userRouter);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})