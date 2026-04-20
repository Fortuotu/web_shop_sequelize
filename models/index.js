const path = require('path');
const fs = require('fs');
const sequelize = require('../util/db');
const models = {};

function modelsAssociation(models) {
    models.user.hasMany(models.product);
    models.product.belongsTo(models.user);
    models.cart.belongsTo(models.user);
    models.user.hasOne(models.cart);
    models.cart.belongsToMany(models.product, { through: models.cartItem });
    models.product.belongsToMany(models.cart, { through: models.cartItem });
    models.order.belongsTo(models.user);
    models.user.hasMany(models.order);
    models.order.belongsToMany(models.product, { through: models.orderItem });
    models.product.belongsToMany(models.order, { through: models.orderItem });
}

module.exports = (() => {
    if (!Object.keys(models).length) {
        const files = fs.readdirSync(__dirname);
        const excludeFiles = ['index.js', '.', '..'];

        for (const fileName of files) {
            if (!excludeFiles.includes(fileName) && (path.extname(fileName) === '.js')) {
                const modelFile = require(path.join(__dirname, fileName));
                models[modelFile.name] = modelFile;
            }
        }

        Object
            .values(models)
            .forEach(model => {
                if (model.associate) {
                    model.associate(models);
                }
            });

        models.sequelize = sequelize;
    }

    modelsAssociation(models);

    return models;
})();