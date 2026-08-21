const {createClient} = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.Redis_pass,
    socket: {
        host: process.env.Host,
        port: process.env.Redis_port
    }
});

module.exports = redisClient;

// client.on('error', err => console.log('Redis Client Error', err));

// await client.connect();

// await client.set('foo', 'bar');
// const result = await client.get('foo');
// console.log(result)  // >>> bar

