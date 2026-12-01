"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileEnumStatements = void 0;
const _1 = require(".");
const classes_1 = require("../classes");
const writeSingleFileEnumStatements = (fileWriter) => {
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writer.blankLine();
    fileWriter.writeHeading(`ENUMS`, 'FAT');
    dmmf.schema.enumTypes.prisma.forEach((enumData) => {
        (0, _1.writePrismaEnum)({ fileWriter }, enumData);
    });
    dmmf.datamodel.enums.forEach((enumData) => {
        (0, _1.writeCustomEnum)({ fileWriter }, enumData);
    });
    fileWriter.writer.newLine();
};
exports.writeSingleFileEnumStatements = writeSingleFileEnumStatements;
//# sourceMappingURL=writeSingleFileEnumStatements.js.map