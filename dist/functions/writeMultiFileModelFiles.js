"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeModelFiles = void 0;
const classes_1 = require("../classes");
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const writeModelFiles = () => {
    const config = (0, config_1.getConfig)();
    const dmmf = (0, classes_1.getExtendedDMMF)();
    if (!config.createModelTypes)
        return;
    const indexFileWriter = new classes_1.FileWriter();
    const folderPath = indexFileWriter.createPath(`${config.outputPath}/modelSchema`);
    if (folderPath) {
        if (config.writeBarrelFiles) {
            indexFileWriter.createFile(`${folderPath}/index.ts`, ({ writeExport }) => {
                const writeExportSet = new Set();
                dmmf.datamodel.models.forEach((model) => {
                    writeExportSet.add(`${model.name}Schema`);
                });
                dmmf.datamodel.types.forEach((model) => {
                    writeExportSet.add(`${model.name}Schema`);
                });
                writeExportSet.forEach((exportName) => {
                    writeExport(`*`, `./${exportName}`);
                });
            });
        }
        dmmf.datamodel.models.forEach((model) => {
            new classes_1.FileWriter().createFile(`${folderPath}/${model.name}Schema.ts`, (fileWriter) => (0, contentWriters_1.writeModelOrType)({ fileWriter }, model));
        });
        dmmf.datamodel.types.forEach((model) => {
            new classes_1.FileWriter().createFile(`${folderPath}/${model.name}Schema.ts`, (fileWriter) => (0, contentWriters_1.writeModelOrType)({ fileWriter }, model));
        });
    }
};
exports.writeModelFiles = writeModelFiles;
//# sourceMappingURL=writeMultiFileModelFiles.js.map