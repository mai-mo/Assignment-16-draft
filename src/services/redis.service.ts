import { createClient } from "redis";

class RedisService {
    
    private client;
    constructor() {
        this.client = createClient();
        

    }
}