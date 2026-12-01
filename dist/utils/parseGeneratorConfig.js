"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseGeneratorConfig = void 0;
const getPrismaClientGeneratorConfig_1 = require("./getPrismaClientGeneratorConfig");
const getPrismaDbProvider_1 = require("./getPrismaDbProvider");
const schemas_1 = require("../schemas");
const getDecimalJSInstalled_1 = require("./getDecimalJSInstalled");
const getPackageVersion_1 = require("./getPackageVersion");
const parseGeneratorConfig = (generatorOptions) => {
    return schemas_1.configSchema.parse({
        ...generatorOptions.generator.config,
        ...(0, getPrismaClientGeneratorConfig_1.getPrismaClientGeneratorConfig)(generatorOptions),
        ...(0, getPrismaDbProvider_1.getPrismaClientProvider)(generatorOptions),
        prismaVersion: (0, getPackageVersion_1.getPackageVersion)('@prisma/client'),
        zodVersion: (0, getPackageVersion_1.getPackageVersion)('zod', {
            fallbackVersion: { major: 4, minor: 0, patch: 0 },
        }),
        decimalJSInstalled: (0, getDecimalJSInstalled_1.getDecimalJSInstalled)(),
        outputPath: generatorOptions.generator.output,
    });
};
exports.parseGeneratorConfig = parseGeneratorConfig;
//# sourceMappingURL=parseGeneratorConfig.js.map