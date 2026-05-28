declare class RedisService {
    private client;
    constructor();
    connect(): Promise<void>;
    get(key: string): Promise<string | null>;
    del(key: string): Promise<void>;
}
declare const _default: RedisService;
export default _default;
//# sourceMappingURL=redis.service.d.ts.map