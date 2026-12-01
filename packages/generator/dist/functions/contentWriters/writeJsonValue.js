"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeJsonValue = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeJsonValue = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    var _a, _b;
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
            writeImport('type { JsonValue }', prismaLibraryPath);
        }
        else if (isPrismaClientGenerator && ((_a = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _a !== void 0 ? _a : 0) >= 7) {
            writeImport('type { JsonValue }', `${prismaClientPath}/runtime/library`);
        }
        else {
            writeImport('type { Prisma }', prismaClientPath);
        }
    }
    let jsonValueTypeName = '';
    if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
        jsonValueTypeName = 'JsonValue';
    }
    else if (isPrismaClientGenerator && ((_b = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _b !== void 0 ? _b : 0) >= 7) {
        jsonValueTypeName = 'JsonValue';
    }
    else {
        jsonValueTypeName = 'Prisma.JsonValue';
    }
    writer
        .blankLine()
        .writeLine(`export const JsonValueSchema: z.ZodType<${jsonValueTypeName}> = z.lazy(() =>`)
        .withIndentationLevel(1, () => {
        writer
            .writeLine('z.union([')
            .withIndentationLevel(2, () => {
            writer
                .writeLine(`z.string(),`)
                .writeLine(`z.number(),`)
                .writeLine(`z.boolean(),`)
                .writeLine(`z.literal(null),`)
                .writeLine(`z.record(z.string(), z.lazy(() => JsonValueSchema.optional())),`)
                .writeLine(`z.array(z.lazy(() => JsonValueSchema)),`);
        })
            .writeLine(`])`);
    })
        .writeLine(`);`);
    writer
        .blankLine()
        .writeLine(`export type JsonValueType = z.infer<typeof JsonValueSchema>;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default JsonValueSchema`);
    }
};
exports.writeJsonValue = writeJsonValue;
//# sourceMappingURL=writeJsonValue.js.map