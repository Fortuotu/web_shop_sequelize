const express = require('express');

const app = express();

const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));

sequelize
    .authenticate()
    .then(() => {
        console.log("Connected to database");
    })
    .catch(err => {
        console.log('Unable to connect to the database', err);
    });

app.get('/', (req, res) => {
    res.json({message: "welcome to app"});
});

app.listen(port, () => {
    console.log(`Server is running http://localhost:${port}`);
});
