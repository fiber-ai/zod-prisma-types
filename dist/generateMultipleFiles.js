"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateMultipleFiles = void 0;
const classes_1 = require("./classes");
const functions_1 = require("./functions");
const config_1 = require("./config");
const generateMultipleFiles = () => {
    const config = (0, config_1.getConfig)();
    if (config.writeBarrelFiles) {
        new classes_1.FileWriter().createFile(`${config.outputPath}/index.ts`, ({ writeExport }) => {
            if (config.createModelTypes) {
                writeExport('*', './modelSchema');
            }
            writeExport('*', `./${config.inputTypePath}`);
            if (config.createInputTypes) {
                writeExport('*', `./${config.outputTypePath}`);
            }
        });
    }
    (0, functions_1.writeModelFiles)();
    (0, functions_1.writeInputTypeFiles)();
    (0, functions_1.writeArgTypeFiles)();
};
exports.generateMultipleFiles = generateMultipleFiles;
//# sourceMappingURL=generateMultipleFiles.js.map