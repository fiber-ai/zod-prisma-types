"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeOutputObjectType = void 0;
const __1 = require("..");
const classes_1 = require("../../classes");
const writeSelect_1 = require("./writeSelect");
const config_1 = require("../../config");
const writeOutputObjectType = ({ fileWriter, getSingleFileContent = false }, field) => {
    const { writer, writeImportSet, writeImport, writeHeading } = fileWriter;
    const dmmf = (0, classes_1.getExtendedDMMF)();
    const { useMultipleFiles, useExactOptionalPropertyTypes, inputTypePath, addSelectType, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        writeImportSet(field.argTypeImports);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
        const modelWithSelect = dmmf.schema.getModelWithIncludeAndSelect(field);
        if (modelWithSelect && addSelectType) {
            const filterdImports = [
                ...modelWithSelect.includeImports,
                ...modelWithSelect.selectImports,
            ].filter((imp) => !!field.argName && !imp.includes(`/${field.argName}`));
            writeImportSet(new Set(filterdImports));
            if (field.writeSelectAndIncludeArgs) {
                writeHeading('Select schema needs to be in file to prevent circular imports');
                (0, writeSelect_1.writeSelect)({ fileWriter, getSingleFileContent: true }, modelWithSelect);
            }
        }
    }
    writer
        .blankLine()
        .write(`export const ${field.argName}Schema: `)
        .write(field.customArgType)
        .write(` = `)
        .write(`z.object(`)
        .inlineBlock(() => {
        const modelType = typeof field.modelType === 'string'
            ? field.modelType
            : field.modelType.name;
        writer
            .conditionalWriteLine(field.writeSelectArg, `select: ${modelType}SelectSchema.optional(),`)
            .conditionalWriteLine(field.writeIncludeArg && !useMultipleFiles, `include: ${modelType}IncludeSchema.optional(),`)
            .conditionalWriteLine(field.writeIncludeArg && useMultipleFiles, `include: z.lazy(() => ${modelType}IncludeSchema).optional(),`);
        field.args.forEach((arg) => {
            writer.write(`${arg.name}: `);
            const { isOptional, isNullable } = arg;
            if (arg.hasMultipleTypes) {
                writer.write(`z.union([ `);
                arg.inputTypes.forEach((inputType, idx) => {
                    const writeComma = idx !== arg.inputTypes.length - 1;
                    (0, __1.writeScalarType)(writer, {
                        inputType,
                        writeLazy: false,
                        writeComma,
                    });
                    (0, __1.writeNonScalarType)(writer, {
                        inputType,
                        writeLazy: false,
                        writeComma,
                    });
                    (0, __1.writeSpecialType)(writer, {
                        inputType,
                        writeLazy: false,
                        writeComma,
                    });
                });
                writer
                    .write(` ])`)
                    .conditionalWrite(arg.isOptional, `.optional()`)
                    .conditionalWrite(arg.isNullable, `.nullable()`)
                    .write(`,`);
            }
            else {
                (0, __1.writeScalarType)(writer, {
                    inputType: arg.inputTypes[0],
                    writeLazy: false,
                    isNullable,
                    isOptional,
                });
                (0, __1.writeNonScalarType)(writer, {
                    inputType: arg.inputTypes[0],
                    writeLazy: false,
                    isNullable,
                    isOptional,
                });
                (0, __1.writeSpecialType)(writer, {
                    inputType: arg.inputTypes[0],
                    writeLazy: false,
                    isNullable,
                    isOptional,
                });
            }
            writer.newLine();
        });
    })
        .write(`)`)
        .write(`.strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${field.argName}Schema;`);
    }
};
exports.writeOutputObjectType = writeOutputObjectType;
//# sourceMappingURL=writeOutputObjectType.js.map