"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileArgTypeStatements = void 0;
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileArgTypeStatements = (fileWriter) => {
    if (!(0, config_1.getConfig)().createInputTypes)
        return;
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writer.blankLine();
    fileWriter.writeHeading(`ARGS`, 'FAT');
    dmmf.schema.outputObjectTypes.argTypes.forEach((outputType) => {
        outputType.prismaActionFields.forEach((field) => {
            (0, contentWriters_1.writeOutputObjectType)({ fileWriter }, field);
        });
    });
};
exports.writeSingleFileArgTypeStatements = writeSingleFileArgTypeStatements;
//# sourceMappingURL=writeSingleFileArgTypeStatements.js.map