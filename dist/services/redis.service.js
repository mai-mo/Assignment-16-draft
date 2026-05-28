import { createClient } from "redis";
class RedisService {
    client;
    constructor() {
        this.client = createClient();
        this.client.on("error", (err) => {
            console.log("Redis Error: ", err);
        });
    }
    async connect() {
        await this.client.connect();
        console.log("Redis Connected");
    }
    async get(key) {
        return await this.client.get(key);
    }
    async del(key) {
        await this.client.del(key);
    }
}
export default new RedisService();
//# sourceMappingURL=redis.service.js.map