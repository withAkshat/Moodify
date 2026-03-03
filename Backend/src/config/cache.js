const { default: Redis } = require("ioredis")

const redis = new Redis({
    port: process.env.REDIS_PORT,
    host: process.env.REDIS_HOST,
    password: process.env.REDIS_PASSWORD
});

redis.on("connect", ()=>{
    console.log("connected to db redis!");
})

module.exports = redis
