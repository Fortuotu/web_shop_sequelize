const express = require('express');
const sequelize = require('./util/db');

const app = express();

const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const models = require('./models/index');
sequelize.models = models;

app.use((req, res, next) => {
    models.user.findByPk(1)
        .then(user => {
            if (!user) {
                return models.user.create({ name: 'John Doe', email: 'john.doe@example.com' });
            }
            return user;
        })
        .then(user => {
            req.user = user;
            next();
        })
        .catch(err => {
            console.log('Error fetching user', err);
            next(err);
        });
});

const productRoutes = require('./routes/products');
app.use(productRoutes);

const productAdminRoutes = require('./routes/admin/products');
app.use('/admin', productAdminRoutes);

const shopRoutes = require('./routes/shop');
app.use(shopRoutes);

sequelize
    .sync({force: true})
    .then(() => {
        return models.user.findByPk(1);
    })
    .then(user => {
        if (!user) {
            return models.user.create({ name: 'John Doe', email: 'john.doe@example.com' });
        }
        return user;
    })
    .then(user => {
        return user.createCart();
    })
    .then((cart) => {
        console.log(cart);
    })
    .catch(err => {
        console.log('Error setting up database', err);
    });

app.get('/', (req, res) => {
    res.json({ message: "welcome to app" });
});

app.listen(port, () => {
    console.log(`Server is running http://localhost:${port}`);
});
