"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileTypeStatements = void 0;
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileTypeStatements = (fileWriter) => {
    const dmmf = (0, classes_1.getExtendedDMMF)();
    if (!(0, config_1.getConfig)().createModelTypes || dmmf.datamodel.types.length === 0)
        return;
    fileWriter.writer.blankLine();
    fileWriter.writeHeading(`COMPOSITE TYPES`, 'FAT');
    dmmf.datamodel.types.forEach((type) => {
        fileWriter.writeHeading(`${type.formattedNames.upperCaseSpace}`, 'SLIM');
        fileWriter.writer.newLine();
        (0, contentWriters_1.writeModelOrType)({ fileWriter }, type);
        fileWriter.writer.newLine();
    });
};
exports.writeSingleFileTypeStatements = writeSingleFileTypeStatements;
//# sourceMappingURL=writeSingleFileTypeStatements.js.map