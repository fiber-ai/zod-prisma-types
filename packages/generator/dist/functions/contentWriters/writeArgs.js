"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeArgs = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeArgs = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }, model) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, prismaClientPath, inputTypePath, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('type { Prisma }', prismaClientPath);
        writeImport(`{ ${model.name}SelectSchema }`, `../${inputTypePath}/${model.name}SelectSchema`);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
        if (model.hasRelationField()) {
            writeImport(`{ ${model.name}IncludeSchema }`, `../${inputTypePath}/${model.name}IncludeSchema`);
        }
    }
    writer
        .blankLine()
        .write(`export const ${model.name}ArgsSchema: `)
        .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.minor) >= 1) ||
        ((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) >= 6) ||
        prismaVersion === undefined, `z.ZodType<Prisma.${model.name}DefaultArgs> = `)
        .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.minor) === 0) ||
        (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 4, `z.ZodType<Prisma.${model.name}Args> = `)
        .write(`z.object(`)
        .inlineBlock(() => {
        writer
            .write(`select: `)
            .write(`z.lazy(() => ${model.name}SelectSchema).optional(),`)
            .newLine()
            .conditionalWrite(model.hasRelationField(), `include: z.lazy(() => ${model.name}IncludeSchema).optional(),`);
    })
        .write(`).strict()`)
        .conditionalWrite(useExactOptionalPropertyTypes, '.transform(ru)')
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${model.name}ArgsSchema;`);
    }
};
exports.writeArgs = writeArgs;
//# sourceMappingURL=writeArgs.js.map