"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = exports.globalConfig = void 0;
const utils_1 = require("../utils");
class GlobalConfigStore {
    constructor() {
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
    }
    initializeWithConfig(config) {
        if (this.isInitialized()) {
            throw new Error('Global config has already been initialized');
        }
        this.config = config;
        return this.config;
    }
    initialize(options) {
        if (this.isInitialized()) {
            throw new Error('Global config has already been initialized');
        }
        this.config = (0, utils_1.parseGeneratorConfig)(options);
        return this.config;
    }
    getConfig() {
        if (!this.config) {
            throw new Error('Global config has not been initialized.');
        }
        return this.config;
    }
    isInitialized() {
        return this.config !== null;
    }
    reset() {
        this.config = null;
    }
}
exports.globalConfig = new GlobalConfigStore();
const getConfig = () => exports.globalConfig.getConfig();
exports.getConfig = getConfig;
//# sourceMappingURL=globalConfig.js.map