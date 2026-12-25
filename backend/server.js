const express = require('express');
const cors = require('cors');

const UserDB = require('./config/db');

const User = require("./config/schema");
const PasswordResetDB = require('./config/PasswordReset');

const userRoutes = require('./routes/userRoutes');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());


UserDB();

app.use(userRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running at Port ${PORT}`);
});

