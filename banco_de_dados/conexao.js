const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('fox_arena', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql',
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
    logging: false,
});

async function testConection() {
    try {
        await sequelize.authenticate();
        console.log('Conexão com o MYSQL estabelecida com sucesso!');
    } catch (error) {
        console.error('Erro ao conectar com o MYSQL:', error);
    }
}

testConection();

module.exports = sequelize;