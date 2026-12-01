"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeDecimalJsLike = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeDecimalJsLike = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    var _a, _b;
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
            writeImport('type { DecimalJsLike }', `${prismaLibraryPath}`);
        }
        else if (isPrismaClientGenerator && ((_a = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _a !== void 0 ? _a : 0) >= 7) {
            writeImport('type { DecimalJsLike }', `${prismaClientPath}/runtime/library`);
        }
        else {
            writeImport('type { Prisma }', `${prismaClientPath}`);
        }
    }
    let decimalJsLikeTypeName = '';
    if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
        decimalJsLikeTypeName = 'DecimalJsLike';
    }
    else if (isPrismaClientGenerator && ((_b = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _b !== void 0 ? _b : 0) >= 7) {
        decimalJsLikeTypeName = 'DecimalJsLike';
    }
    else {
        decimalJsLikeTypeName = 'Prisma.DecimalJsLike';
    }
    writer
        .blankLine()
        .writeLine(`export const DecimalJsLikeSchema: z.ZodType<${decimalJsLikeTypeName}> = z.object({`)
        .withIndentationLevel(1, () => {
        writer
            .writeLine(`d: z.array(z.number()),`)
            .writeLine(`e: z.number(),`)
            .writeLine(`s: z.number(),`)
            .writeLine(`toFixed: z.any(),`);
    })
        .writeLine(`})`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default DecimalJsLikeSchema;`);
    }
};
exports.writeDecimalJsLike = writeDecimalJsLike;
//# sourceMappingURL=writeDecimalJsLike.js.map