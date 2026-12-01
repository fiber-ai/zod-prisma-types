"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeIsValidDecimalInput = void 0;
const config_1 = require("../../config");
const writeIsValidDecimalInput = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    var _a, _b;
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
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
        .writeLine(`export const DECIMAL_STRING_REGEX = /^(?:-?Infinity|NaN|-?(?:0[bB][01]+(?:\\.[01]+)?(?:[pP][-+]?\\d+)?|0[oO][0-7]+(?:\\.[0-7]+)?(?:[pP][-+]?\\d+)?|0[xX][\\da-fA-F]+(?:\\.[\\da-fA-F]+)?(?:[pP][-+]?\\d+)?|(?:\\d+|\\d*\\.\\d+)(?:[eE][-+]?\\d+)?))$/;`)
        .blankLine()
        .writeLine(`export const isValidDecimalInput =`)
        .withIndentationLevel(1, () => {
        writer
            .write(`(v?: null | string | number | ${decimalJsLikeTypeName}): v is string | number | ${decimalJsLikeTypeName} => `)
            .inlineBlock(() => {
            writer
                .writeLine(`if (v === undefined || v === null) return false;`)
                .writeLine(`return (`)
                .withIndentationLevel(3, () => {
                writer
                    .writeLine(`(typeof v === 'object' && 'd' in v && 'e' in v && 's' in v && 'toFixed' in v) ||`)
                    .writeLine(`(typeof v === 'string' && DECIMAL_STRING_REGEX.test(v)) ||`)
                    .writeLine(`typeof v === 'number'`);
            })
                .write(`)`);
        })
            .write(`;`);
    });
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default isValidDecimalInput;`);
    }
};
exports.writeIsValidDecimalInput = writeIsValidDecimalInput;
//# sourceMappingURL=writeIsValidDecimalInput.js.map