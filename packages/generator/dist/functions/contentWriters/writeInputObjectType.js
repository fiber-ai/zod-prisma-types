"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeInputObjectType = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeInputObjectType = ({ fileWriter: { writer, writeImportSet, writeImport }, getSingleFileContent = false, }, inputType) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, addInputTypeValidation, zodVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        writeImportSet(inputType.imports);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `./RemoveUndefined`);
        }
    }
    const type = inputType.hasOmitFields()
        ? `z.ZodType<Omit<Prisma.${inputType.name}, ${inputType.getOmitFieldsUnion()}>>`
        : `z.ZodType<Prisma.${inputType.name}>`;
    writer.blankLine().write(`export const ${inputType.name}Schema: ${type} = `);
    const { extendedWhereUniqueFields } = inputType;
    const writeExtendedWhereUniqueInput = Array.isArray(extendedWhereUniqueFields) &&
        extendedWhereUniqueFields.length !== 0;
    if (writeExtendedWhereUniqueInput) {
        if (extendedWhereUniqueFields.length === 1) {
            writer
                .write(`z.object(`)
                .inlineBlock(() => {
                extendedWhereUniqueFields[0].forEach((field, idx) => {
                    writeInputTypeField({
                        writer,
                        field,
                        writeComma: idx !== extendedWhereUniqueFields[0].length - 1,
                        writeValidation: addInputTypeValidation,
                    });
                });
            })
                .write(`)`)
                .newLine()
                .write(`.and(`);
        }
        else {
            writer
                .write(`z.union([`)
                .newLine()
                .withIndentationLevel(1, () => {
                extendedWhereUniqueFields.forEach((field) => {
                    writer
                        .write(`z.object(`)
                        .inlineBlock(() => {
                        field.forEach((field, idx) => {
                            writeInputTypeField({
                                writer,
                                field,
                                writeComma: idx !== extendedWhereUniqueFields[0].length - 1,
                                writeValidation: addInputTypeValidation,
                            });
                        });
                    })
                        .write(`),`)
                        .newLine();
                });
            })
                .writeLine(`])`)
                .write(`.and(`);
        }
    }
    writer
        .conditionalWrite(Number(zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) >= 4, `z.strictObject(`)
        .conditionalWrite(Number(zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) < 4, `z.object(`)
        .inlineBlock(() => {
        inputType.fields.forEach((field) => {
            writeInputTypeField({
                writer,
                field,
                writeValidation: addInputTypeValidation,
                writeComma: field !== inputType.fields[inputType.fields.length - 1],
            });
        });
    })
        .write(`)`)
        .conditionalWrite(Number(zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) < 4, `.strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .conditionalWrite(writeExtendedWhereUniqueInput, `)`)
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${inputType.name}Schema;`);
    }
};
exports.writeInputObjectType = writeInputObjectType;
const writeInputTypeField = ({ writer, field, writeValidation = false, }) => {
    const { zodCustomErrors, zodValidatorString, zodCustomValidatorString } = field;
    if (field.zodOmitField) {
        writer.write(`// omitted: `);
    }
    writer
        .write(`${field.name}: `)
        .conditionalWrite(field.hasMultipleTypes, `z.union([ `);
    field.inputTypes.forEach((inputType, idx) => {
        var _a;
        const writeComma = idx !== field.inputTypes.length - 1;
        (0, __1.writeScalarType)(writer, {
            inputType,
            zodCustomErrors,
            zodValidatorString,
            zodCustomValidatorString,
            writeComma,
            writeValidation,
            isTopLevelValidator: Boolean(field.zodValidatorString) &&
                ((_a = field.linkedField) === null || _a === void 0 ? void 0 : _a.isTopLevelValidator),
        });
        (0, __1.writeNonScalarType)(writer, {
            inputType,
            writeComma,
        });
        (0, __1.writeSpecialType)(writer, {
            inputType,
            zodCustomErrors,
            zodCustomValidatorString,
            writeComma,
            writeValidation,
        });
    });
    writer
        .conditionalWrite(field.hasMultipleTypes, ` ])`)
        .conditionalWrite(field.isOptional, `.optional()`)
        .conditionalWrite(field.isNullable, `.nullable()`)
        .write(`,`)
        .newLine();
};
//# sourceMappingURL=writeInputObjectType.js.map