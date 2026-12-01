"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSelect = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeSelect = ({ fileWriter: { writer, writeImport, writeImportSet }, getSingleFileContent = false, }, model) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, prismaClientPath, inputTypePath, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('type { Prisma }', prismaClientPath);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
        writeImportSet(model.selectImports);
    }
    writer
        .blankLine()
        .write(`export const ${model.name}SelectSchema: `)
        .write(`z.ZodType<Prisma.${model.name}Select> = `)
        .write(`z.object(`)
        .inlineBlock(() => {
        model.fields.forEach((field) => {
            if (field.isEnumOutputType()) {
                return writer
                    .write(`${field.name}: `)
                    .write(`z.boolean()`)
                    .write(`.optional(),`)
                    .newLine();
            }
            if (field.writeSelectFindManyField) {
                return writer
                    .write(`${field.name}: `)
                    .write(`z.union([`)
                    .write(`z.boolean(),`)
                    .write(`z.lazy(() => ${field.outputType.type}FindManyArgsSchema)`)
                    .write(`])`)
                    .write(`.optional()`)
                    .write(`,`)
                    .newLine();
            }
            if (field.writeSelectField) {
                return writer
                    .write(`${field.name}: `)
                    .write(`z.union([`)
                    .write(`z.boolean(),`)
                    .write(`z.lazy(() => ${field.outputType.type}ArgsSchema)`)
                    .write(`])`)
                    .write(`.optional()`)
                    .write(`,`)
                    .newLine();
            }
            return writer
                .write(`${field.name}: `)
                .write(`z.boolean()`)
                .write(`.optional(),`)
                .newLine();
        });
    });
    writer
        .write(`)`)
        .write(`.strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .newLine();
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${model.name}SelectSchema;`);
    }
};
exports.writeSelect = writeSelect;
//# sourceMappingURL=writeSelect.js.map