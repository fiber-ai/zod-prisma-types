"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeTransformJsonNull = void 0;
const config_1 = require("../../config");
const writeTransformJsonNull = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        if (isPrismaClientGenerator) {
            writeImport('type { objectEnumValues, JsonValue }', prismaLibraryPath);
        }
        else {
            writeImport('{ Prisma }', prismaClientPath);
        }
    }
    const jsonValueTypeName = isPrismaClientGenerator
        ? 'JsonValue'
        : 'Prisma.JsonValue';
    const nullTypesTypeName = isPrismaClientGenerator
        ? 'typeof objectEnumValues.instances'
        : 'Prisma.NullTypes';
    writer
        .newLine()
        .write(`export type NullableJsonInput = `)
        .write(`${jsonValueTypeName} | `)
        .write(`null | `)
        .write(`'JsonNull' | `)
        .write(`'DbNull' | `)
        .write(`${nullTypesTypeName}.DbNull | `)
        .write(`${nullTypesTypeName}.JsonNull;`)
        .blankLine();
    writer
        .write(`export const transformJsonNull = (v?: NullableJsonInput) => `)
        .inlineBlock(() => {
        writer
            .writeLine(`if (!v || v === 'DbNull') return ${nullTypesTypeName}.DbNull;`)
            .writeLine(`if (v === 'JsonNull') return ${nullTypesTypeName}.JsonNull;`)
            .writeLine(`return v;`);
    })
        .write(`;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default transformJsonNull;`);
    }
};
exports.writeTransformJsonNull = writeTransformJsonNull;
//# sourceMappingURL=writeTransformJsonNull.js.map