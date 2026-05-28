import { createClient } from "redis";

class RedisService {
    private client;

    constructor() {
        this.client = createClient();

        this.client.on("error", (err: Error) => {
            console.log("Redis Error: ", err);
        });
    }

    async connect() {
        await this.client.connect();
        console.log("Redis Connected");

    }

    async get(key: string) {
        return await this.client.get(key);
    }

    async del(key: string){
        await this.client.del(key)
    }
}

export default new RedisService();