"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileIncludeSelectStatements = void 0;
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileIncludeSelectStatements = (fileWriter) => {
    if (!(0, config_1.getConfig)().createInputTypes)
        return;
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writer.blankLine();
    fileWriter.writeHeading(`SELECT & INCLUDE`, 'FAT');
    fileWriter.writer.blankLine();
    dmmf.schema.outputObjectTypes.model.forEach((model) => {
        fileWriter.writeHeading(`${model.formattedNames.upperCaseSpace}`, 'SLIM');
        if (model.writeInclude()) {
            (0, contentWriters_1.writeInclude)({ fileWriter }, model);
        }
        if (model.writeIncludeArgs()) {
            (0, contentWriters_1.writeArgs)({ fileWriter }, model);
        }
        if (model.writeCountArgs()) {
            (0, contentWriters_1.writeCountArgs)({ fileWriter }, model);
            (0, contentWriters_1.writeCountSelect)({ fileWriter }, model);
        }
        (0, contentWriters_1.writeSelect)({ fileWriter }, model);
        fileWriter.writer.blankLine();
    });
};
exports.writeSingleFileIncludeSelectStatements = writeSingleFileIncludeSelectStatements;
//# sourceMappingURL=writeSingleFileIncludeSelectStatements.js.map