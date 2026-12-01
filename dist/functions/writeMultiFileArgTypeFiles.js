"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeArgTypeFiles = void 0;
const classes_1 = require("../classes");
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const writeArgTypeFiles = () => {
    const config = (0, config_1.getConfig)();
    const dmmf = (0, classes_1.getExtendedDMMF)();
    if (!config.createInputTypes)
        return;
    const indexFileWriter = new classes_1.FileWriter();
    const folderPath = indexFileWriter.createPath(`${config.outputPath}/${config.outputTypePath}`);
    if (folderPath) {
        if (config.writeBarrelFiles) {
            indexFileWriter.createFile(`${folderPath}/index.ts`, ({ writeExport }) => {
                const writeExportSet = new Set();
                dmmf.schema.outputObjectTypes.model.forEach((model) => {
                    if (model.hasRelationField()) {
                        writeExportSet.add(`${model.name}ArgsSchema`);
                    }
                });
                dmmf.schema.outputObjectTypes.argTypes.forEach((outputType) => {
                    outputType.prismaActionFields.forEach((field) => {
                        writeExportSet.add(`${field.argName}Schema`);
                    });
                });
                writeExportSet.forEach((exportName) => {
                    writeExport(`{ ${exportName} }`, `./${exportName}`);
                });
            });
        }
        dmmf.schema.outputObjectTypes.model.forEach((model) => {
            if (model.writeIncludeArgs()) {
                new classes_1.FileWriter().createFile(`${folderPath}/${model.name}ArgsSchema.ts`, (fileWriter) => (0, contentWriters_1.writeArgs)({ fileWriter }, model));
            }
            if (model.writeCountArgs()) {
                new classes_1.FileWriter().createFile(`${folderPath}/${model.name}CountOutputTypeArgsSchema.ts`, (fileWriter) => (0, contentWriters_1.writeCountArgs)({ fileWriter }, model));
                new classes_1.FileWriter().createFile(`${folderPath}/${model.name}CountOutputTypeSelectSchema.ts`, (fileWriter) => (0, contentWriters_1.writeCountSelect)({ fileWriter }, model));
            }
        });
        dmmf.schema.outputObjectTypes.argTypes.forEach((outputType) => {
            outputType.prismaActionFields.forEach((field) => {
                new classes_1.FileWriter().createFile(`${folderPath}/${field.argName}Schema.ts`, (fileWriter) => (0, contentWriters_1.writeOutputObjectType)({ fileWriter }, field));
            });
        });
    }
};
exports.writeArgTypeFiles = writeArgTypeFiles;
//# sourceMappingURL=writeMultiFileArgTypeFiles.js.map