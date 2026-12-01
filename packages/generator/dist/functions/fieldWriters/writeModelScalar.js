"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeScalar = void 0;
const _1 = require(".");
const config_1 = require("../../config");
const writeScalar = ({ writer, field, writeOptionalDefaults = false, }) => {
    const { coerceDate, zodVersion } = (0, config_1.getConfig)();
    if (field.type === 'DateTime') {
        writer
            .write(`${field.name}: `)
            .conditionalWrite(!coerceDate, `z.${field.zodType}(`)
            .conditionalWrite(coerceDate, `z.coerce.${field.zodType}(`)
            .conditionalWrite(!!field.zodCustomErrors, field.zodCustomErrors)
            .write(`)`)
            .conditionalWrite(!!field.zodValidatorString, field.zodValidatorString);
        return (0, _1.writeFieldAdditions)({ writer, field, writeOptionalDefaults });
    }
    if (field.isTopLevelValidator && (zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) === 4) {
        writer
            .write(`${field.name}: `)
            .write(`z`)
            .conditionalWrite(!!field.zodValidatorString, field.zodValidatorString);
        return (0, _1.writeFieldAdditions)({ writer, field, writeOptionalDefaults });
    }
    writer
        .write(`${field.name}: `)
        .write(`z.${field.zodType}(`)
        .conditionalWrite(!!field.zodCustomErrors, field.zodCustomErrors)
        .write(`)`)
        .conditionalWrite(!!field.zodValidatorString, field.zodValidatorString);
    return (0, _1.writeFieldAdditions)({ writer, field, writeOptionalDefaults });
};
exports.writeScalar = writeScalar;
//# sourceMappingURL=writeModelScalar.js.map