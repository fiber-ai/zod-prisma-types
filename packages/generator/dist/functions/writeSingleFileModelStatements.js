"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileModelStatements = void 0;
const contentWriters_1 = require("./contentWriters");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileModelStatements = (fileWriter) => {
    if (!(0, config_1.getConfig)().createModelTypes)
        return;
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writeHeading(`MODELS`, 'FAT');
    dmmf.datamodel.models.forEach((model) => {
        (0, contentWriters_1.writeModelOrType)({ fileWriter }, model);
        fileWriter.writer.newLine();
    });
};
exports.writeSingleFileModelStatements = writeSingleFileModelStatements;
//# sourceMappingURL=writeSingleFileModelStatements.js.map