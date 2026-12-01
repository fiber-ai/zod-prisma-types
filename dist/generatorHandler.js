"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const generator_helper_1 = require("@prisma/generator-helper");
const classes_1 = require("./classes");
const generateMultipleFiles_1 = require("./generateMultipleFiles");
const generateSingleFile_1 = require("./generateSingleFile");
const utils_1 = require("./utils");
const globalConfig_1 = require("./config/globalConfig");
(0, generator_helper_1.generatorHandler)({
    onManifest: () => {
        return {
            defaultOutput: './generated/zod',
            prettyName: 'Zod Prisma Types',
        };
    },
    onGenerate: async (generatorOptions) => {
        if ((0, utils_1.skipGenerator)())
            return;
        const { outputPath, useMultipleFiles } = globalConfig_1.globalConfig.initialize(generatorOptions);
        classes_1.ExtendedDMMFSingleton.initialize(generatorOptions.dmmf);
        classes_1.DirectoryHelper.removeDir(outputPath);
        classes_1.DirectoryHelper.createDir(outputPath);
        if (useMultipleFiles) {
            return (0, generateMultipleFiles_1.generateMultipleFiles)();
        }
        return (0, generateSingleFile_1.generateSingleFile)();
    },
});
//# sourceMappingURL=generatorHandler.js.map