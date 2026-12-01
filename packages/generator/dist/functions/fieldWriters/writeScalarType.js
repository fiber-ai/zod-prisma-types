"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeScalarType = void 0;
const config_1 = require("../../config");
const writeScalarType = (writer, { inputType, isOptional, isNullable, writeComma = true, zodCustomErrors, zodValidatorString, zodCustomValidatorString, writeValidation = true, isTopLevelValidator = false, }) => {
    const zodType = inputType.getZodScalarType();
    if (!zodType)
        return;
    const { addInputTypeValidation, coerceDate } = (0, config_1.getConfig)();
    if (zodCustomValidatorString) {
        if (zodType === 'date') {
            return writer
                .conditionalWrite(addInputTypeValidation, zodCustomValidatorString)
                .conditionalWrite(!addInputTypeValidation && !coerceDate, `z.${zodType}()`)
                .conditionalWrite(!addInputTypeValidation && coerceDate, `z.coerce.${zodType}()`)
                .conditionalWrite(inputType.isList, `.array()`)
                .conditionalWrite(isOptional, `.optional()`)
                .conditionalWrite(isNullable, `.nullable()`)
                .conditionalWrite(writeComma, `, `);
        }
        return writer
            .conditionalWrite(addInputTypeValidation, zodCustomValidatorString)
            .conditionalWrite(!addInputTypeValidation, `z.${zodType}()`)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    if (zodType === 'date') {
        return writer
            .conditionalWrite(!coerceDate, `z.${zodType}(`)
            .conditionalWrite(coerceDate, `z.coerce.${zodType}(`)
            .conditionalWrite(writeValidation && !!zodCustomErrors, zodCustomErrors)
            .write(`)`)
            .conditionalWrite(writeValidation && !!zodValidatorString, zodValidatorString)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    if (isTopLevelValidator) {
        return writer
            .write(`z`)
            .write(zodValidatorString)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    return writer
        .write(`z.${zodType}(`)
        .conditionalWrite(writeValidation && !!zodCustomErrors, zodCustomErrors)
        .write(`)`)
        .conditionalWrite(writeValidation && !!zodValidatorString, zodValidatorString)
        .conditionalWrite(inputType.isList, `.array()`)
        .conditionalWrite(isOptional, `.optional()`)
        .conditionalWrite(isNullable, `.nullable()`)
        .conditionalWrite(writeComma, `,`);
};
exports.writeScalarType = writeScalarType;
//# sourceMappingURL=writeScalarType.js.map