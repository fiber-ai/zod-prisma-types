"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeCountSelect = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeCountSelect = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }, model) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, prismaClientPath, inputTypePath, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('type { Prisma }', prismaClientPath);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
    }
    writer
        .blankLine()
        .write(`export const ${model.name}CountOutputTypeSelectSchema: `)
        .write(`z.ZodType<Prisma.${model.name}CountOutputTypeSelect> = `)
        .write(`z.object(`)
        .inlineBlock(() => {
        model.fields.forEach((field) => {
            if (field.isListOutputType() && field.isObjectOutputType()) {
                writer.writeLine(`${field.name}: z.boolean().optional(),`);
            }
        });
    })
        .write(`).strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer
            .blankLine()
            .writeLine(`export default ${model.name}CountOutputTypeSelectSchema;`);
    }
};
exports.writeCountSelect = writeCountSelect;
//# sourceMappingURL=writeCountSelect.js.map