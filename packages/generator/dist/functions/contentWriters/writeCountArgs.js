"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeCountArgs = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeCountArgs = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }, model) => {
    const { useMultipleFiles, useExactOptionalPropertyTypes, prismaClientPath, inputTypePath, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('type { Prisma }', prismaClientPath);
        if (useExactOptionalPropertyTypes) {
            writeImport('ru', `../${inputTypePath}/RemoveUndefined`);
        }
        writeImport(`{ ${model.name}CountOutputTypeSelectSchema }`, `./${model.name}CountOutputTypeSelectSchema`);
    }
    writer
        .blankLine()
        .write(`export const ${model.name}CountOutputTypeArgsSchema: `)
        .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.minor) >= 1) ||
        ((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) >= 6) ||
        prismaVersion === undefined, `z.ZodType<Prisma.${model.name}CountOutputTypeDefaultArgs> = `)
        .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.minor) === 0) ||
        (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 4, `z.ZodType<Prisma.${model.name}CountOutputTypeArgs> = `)
        .write('z.object(')
        .inlineBlock(() => {
        writer.writeLine(`select: z.lazy(() => ${model.name}CountOutputTypeSelectSchema).nullish(),`);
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
exports.writeCountArgs = writeCountArgs;
//# sourceMappingURL=writeCountArgs.js.map