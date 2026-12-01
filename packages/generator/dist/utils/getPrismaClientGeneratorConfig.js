"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientGeneratorConfig = void 0;
const path_1 = __importDefault(require("path"));
const getPrismaClientGeneratorConfig = (options) => {
    var _a, _b, _c, _d, _e;
    const prismaClientOptions = options.otherGenerators.find((g) => g.provider.value === 'prisma-client-js' ||
        g.provider.value === 'prisma-client');
    const isPrismaClientGenerator = (prismaClientOptions === null || prismaClientOptions === void 0 ? void 0 : prismaClientOptions.provider.value) === 'prisma-client';
    const prismaLibraryPath = (prismaClientOptions === null || prismaClientOptions === void 0 ? void 0 : prismaClientOptions.previewFeatures.includes('queryCompiler'))
        ? '@prisma/client/runtime/client'
        : '@prisma/client/runtime/library';
    const baseOptions = {
        isPrismaClientGenerator,
        prismaLibraryPath,
    };
    if (!((_a = options.generator.output) === null || _a === void 0 ? void 0 : _a.value) ||
        !(prismaClientOptions === null || prismaClientOptions === void 0 ? void 0 : prismaClientOptions.isCustomOutput) ||
        !((_b = prismaClientOptions === null || prismaClientOptions === void 0 ? void 0 : prismaClientOptions.output) === null || _b === void 0 ? void 0 : _b.value))
        return baseOptions;
    if ((_c = options.generator.config) === null || _c === void 0 ? void 0 : _c['prismaClientPath']) {
        return {
            ...baseOptions,
            prismaClientPath: (_d = options.generator.config) === null || _d === void 0 ? void 0 : _d['prismaClientPath'],
        };
    }
    const prismaClientPath = path_1.default
        .relative(options.generator.output.value, prismaClientOptions.output.value)
        .replace(/\\/g, '/');
    if (!prismaClientPath)
        return baseOptions;
    if ((_e = options.generator.config) === null || _e === void 0 ? void 0 : _e['useMultipleFiles']) {
        return {
            ...baseOptions,
            prismaClientPath: `../${prismaClientPath}`,
        };
    }
    return { ...baseOptions, prismaClientPath };
};
exports.getPrismaClientGeneratorConfig = getPrismaClientGeneratorConfig;
//# sourceMappingURL=getPrismaClientGeneratorConfig.js.map