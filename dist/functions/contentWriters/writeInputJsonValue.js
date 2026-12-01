"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeInputJsonValue = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeInputJsonValue = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    var _a, _b;
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
            writeImport('type { InputJsonValue }', prismaLibraryPath);
        }
        else if (isPrismaClientGenerator && ((_a = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _a !== void 0 ? _a : 0) >= 7) {
            writeImport('type { InputJsonValue }', `${prismaClientPath}/runtime/library`);
        }
        else {
            writeImport('{ Prisma }', prismaClientPath);
        }
    }
    let inputJsonValueTypeName = '';
    if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
        inputJsonValueTypeName = 'InputJsonValue';
    }
    else if (isPrismaClientGenerator && ((_b = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _b !== void 0 ? _b : 0) >= 7) {
        inputJsonValueTypeName = 'InputJsonValue';
    }
    else {
        inputJsonValueTypeName = 'Prisma.InputJsonValue';
    }
    writer
        .blankLine()
        .writeLine(`export const InputJsonValueSchema: z.ZodType<${inputJsonValueTypeName}> = z.lazy(() =>`)
        .withIndentationLevel(1, () => {
        writer
            .writeLine('z.union([')
            .withIndentationLevel(2, () => {
            writer
                .writeLine(`z.string(),`)
                .writeLine(`z.number(),`)
                .writeLine(`z.boolean(),`)
                .writeLine(`z.object({ toJSON: z.any() }),`)
                .writeLine(`z.record(z.string(), z.lazy(() => z.union([InputJsonValueSchema, z.literal(null)]))),`)
                .writeLine(`z.array(z.lazy(() => z.union([InputJsonValueSchema, z.literal(null)]))),`);
        })
            .writeLine(`])`);
    })
        .writeLine(`);`);
    writer
        .blankLine()
        .writeLine(`export type InputJsonValueType = z.infer<typeof InputJsonValueSchema>;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default InputJsonValueSchema;`);
    }
};
exports.writeInputJsonValue = writeInputJsonValue;
//# sourceMappingURL=writeInputJsonValue.js.map