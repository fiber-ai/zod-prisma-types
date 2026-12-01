"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileInputTypeStatements = void 0;
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileInputTypeStatements = (fileWriter) => {
    if (!(0, config_1.getConfig)().createInputTypes)
        return;
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writer.blankLine();
    fileWriter.writeHeading(`INPUT TYPES`, 'FAT');
    dmmf.schema.inputObjectTypes.prisma.forEach((inputType) => {
        (0, contentWriters_1.writeInputObjectType)({ fileWriter }, inputType);
        fileWriter.writer.newLine();
    });
};
exports.writeSingleFileInputTypeStatements = writeSingleFileInputTypeStatements;
//# sourceMappingURL=writeSingleFileInputTypeStatements.js.map