"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSingleFile = void 0;
const classes_1 = require("./classes");
const functions_1 = require("./functions");
const config_1 = require("./config");
const generateSingleFile = () => {
    const { outputPath } = (0, config_1.getConfig)();
    new classes_1.FileWriter().createFile(`${outputPath}/index.ts`, (fileWriter) => {
        (0, functions_1.writeSingleFileImportStatements)(fileWriter);
        (0, functions_1.writeSingleFileHelperStatements)(fileWriter);
        (0, functions_1.writeSingleFileEnumStatements)(fileWriter);
        (0, functions_1.writeSingleFileModelStatements)(fileWriter);
        (0, functions_1.writeSingleFileTypeStatements)(fileWriter);
        (0, functions_1.writeSingleFileIncludeSelectStatements)(fileWriter);
        (0, functions_1.writeSingleFileInputTypeStatements)(fileWriter);
        (0, functions_1.writeSingleFileArgTypeStatements)(fileWriter);
    });
};
exports.generateSingleFile = generateSingleFile;
//# sourceMappingURL=generateSingleFile.js.map