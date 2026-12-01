"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileHelperStatements = void 0;
const _1 = require(".");
const writeRemoveUndefined_1 = require("./contentWriters/writeRemoveUndefined");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileHelperStatements = (fileWriter) => {
    const dmmf = (0, classes_1.getExtendedDMMF)();
    fileWriter.writer.blankLine();
    fileWriter.writeHeading('HELPER FUNCTIONS', 'FAT');
    fileWriter.writer.blankLine();
    if ((0, config_1.getConfig)().useExactOptionalPropertyTypes) {
        fileWriter.writeHeading(`EXACT OPTIONAL PROPERTY TYPES`, 'SLIM');
        (0, writeRemoveUndefined_1.writeRemoveUndefined)({ fileWriter });
        fileWriter.writer.newLine();
    }
    if (dmmf.schema.hasJsonTypes) {
        fileWriter.writeHeading(`JSON`, 'SLIM');
        (0, _1.writeTransformJsonNull)({ fileWriter });
        (0, _1.writeJsonValue)({ fileWriter });
        (0, _1.writeNullableJsonValue)({ fileWriter });
        (0, _1.writeInputJsonValue)({ fileWriter });
        fileWriter.writer.newLine();
    }
    if (dmmf.schema.hasDecimalTypes) {
        fileWriter.writeHeading(`DECIMAL`, 'SLIM');
        (0, _1.writeDecimalJsLike)({ fileWriter });
        (0, _1.writeIsValidDecimalInput)({ fileWriter });
        fileWriter.writer.newLine();
    }
};
exports.writeSingleFileHelperStatements = writeSingleFileHelperStatements;
//# sourceMappingURL=writeSingleFileHelperStatements.js.map