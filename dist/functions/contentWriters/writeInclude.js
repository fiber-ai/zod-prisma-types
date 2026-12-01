"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeInclude = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeInclude = ({ fileWriter: { writer, writeImport, writeImportSet } }, model, getSingleFileContent = false) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, prismaClientPath, inputTypePath, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('type { Prisma }', prismaClientPath);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
        writeImportSet(model.includeImports);
    }
    writer
        .blankLine()
        .write(`export const ${model.name}IncludeSchema: `)
        .write(`z.ZodType<Prisma.${model.name}Include> = `)
        .write(`z.object(`)
        .inlineBlock(() => {
        model.fields.forEach((field) => {
            if (field.writeIncludeField) {
                writer
                    .write(`${field.name}: `)
                    .write(`z.union([`)
                    .write(`z.boolean(),`)
                    .conditionalWrite(field.isListOutputType(), `z.lazy(() => ${field.outputType.type}FindManyArgsSchema)`)
                    .conditionalWrite(!field.isListOutputType(), `z.lazy(() => ${field.outputType.type}ArgsSchema)`)
                    .write(`]).optional(),`)
                    .newLine();
            }
        });
    })
        .write(`).strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${model.name}IncludeSchema;`);
    }
};
exports.writeInclude = writeInclude;
//# sourceMappingURL=writeInclude.js.map