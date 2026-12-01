"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writePrismaEnum = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writePrismaEnum = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }, { useNativeEnum, values, name }) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const { useMultipleFiles, prismaClientPath, prismaLibraryPath, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
    }
    if (useNativeEnum) {
        writer.blankLine().write(`export const ${name}Schema = z.enum([`);
        values.forEach((value, idx) => {
            const writeComma = idx !== values.length - 1;
            writer.write(`'${value}'${writeComma ? ',' : ''}`);
        });
        writer.write(`]);`);
    }
    else {
        if (name === 'JsonNullValueInput') {
            writer
                .conditionalWrite(useMultipleFiles && !isPrismaClientGenerator, `import { Prisma } from '${prismaClientPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6, `import { objectEnumValues } from '${prismaLibraryPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                ((_a = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _a !== void 0 ? _a : 0) >= 7, `import { NullTypes } from '${prismaClientPath}/runtime/client';`)
                .blankLine()
                .write(`export const ${name}Schema = z.enum([`);
            values.forEach((value) => {
                writer.write(`'${value}',`);
            });
            let jsonNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                jsonNullTypeName = 'objectEnumValues.instances.JsonNull';
            }
            else if (isPrismaClientGenerator && ((_b = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _b !== void 0 ? _b : 0) >= 7) {
                jsonNullTypeName = 'NullTypes.JsonNull';
            }
            else {
                jsonNullTypeName = 'Prisma.JsonNull';
            }
            writer.write(`]).transform((value) => (value === 'JsonNull' ? ${jsonNullTypeName} : value));`);
            return;
        }
        if (name === 'NullableJsonNullValueInput') {
            writer
                .conditionalWrite(useMultipleFiles && !isPrismaClientGenerator, `import { Prisma } from '${prismaClientPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6, `import { DbNull, JsonNull } from '${prismaLibraryPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                ((_c = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _c !== void 0 ? _c : 0) >= 7, `import { NullTypes } from '${prismaClientPath}/runtime/client';`)
                .blankLine()
                .write(`export const ${name}Schema = z.enum([`);
            values.forEach((value) => {
                writer.write(`'${value}',`);
            });
            let jsonNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                jsonNullTypeName = 'objectEnumValues.instances.JsonNull';
            }
            else if (isPrismaClientGenerator && ((_d = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _d !== void 0 ? _d : 0) >= 7) {
                jsonNullTypeName = 'NullTypes.JsonNull';
            }
            else {
                jsonNullTypeName = 'Prisma.JsonNull';
            }
            let dbNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                dbNullTypeName = 'objectEnumValues.instances.DbNull';
            }
            else if (isPrismaClientGenerator && ((_e = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _e !== void 0 ? _e : 0) >= 7) {
                dbNullTypeName = 'NullTypes.DbNull';
            }
            else {
                dbNullTypeName = 'Prisma.DbNull';
            }
            writer.write(`]).transform((value) => value === 'JsonNull' ? ${jsonNullTypeName} : value === 'DbNull' ? ${dbNullTypeName} : value);`);
            return;
        }
        if (name === 'JsonNullValueFilter') {
            writer
                .conditionalWrite(useMultipleFiles && !isPrismaClientGenerator, `import { Prisma } from '${prismaClientPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6, `import { objectEnumValues } from '${prismaLibraryPath}';`)
                .conditionalWrite(useMultipleFiles &&
                isPrismaClientGenerator &&
                ((_f = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _f !== void 0 ? _f : 0) >= 7, `import { NullTypes } from '${prismaClientPath}/runtime/client';`)
                .blankLine()
                .write(`export const ${name}Schema = z.enum([`);
            values.forEach((value) => {
                writer.write(`'${value}',`);
            });
            let jsonNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                jsonNullTypeName = 'objectEnumValues.instances.JsonNull';
            }
            else if (isPrismaClientGenerator && ((_g = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _g !== void 0 ? _g : 0) >= 7) {
                jsonNullTypeName = 'NullTypes.JsonNull';
            }
            else {
                jsonNullTypeName = 'Prisma.JsonNull';
            }
            let anyNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                anyNullTypeName = 'objectEnumValues.instances.AnyNull';
            }
            else if (isPrismaClientGenerator && ((_h = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _h !== void 0 ? _h : 0) >= 7) {
                anyNullTypeName = 'NullTypes.AnyNull';
            }
            else {
                anyNullTypeName = 'Prisma.AnyNull';
            }
            let dbNullTypeName = '';
            if (isPrismaClientGenerator && (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 6) {
                dbNullTypeName = 'objectEnumValues.instances.DbNull';
            }
            else if (isPrismaClientGenerator && ((_j = prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) !== null && _j !== void 0 ? _j : 0) >= 7) {
                dbNullTypeName = 'NullTypes.DbNull';
            }
            else {
                dbNullTypeName = 'Prisma.DbNull';
            }
            writer.write(`]).transform((value) => value === 'JsonNull' ? ${jsonNullTypeName} : value === 'DbNull' ? ${dbNullTypeName} : value === 'AnyNull' ? ${anyNullTypeName} : value);`);
            return;
        }
        writer
            .write(`export const ${name}Schema = z.enum([`);
        values.forEach((value) => {
            writer.write(`'${value}',`);
        });
        writer.write(`])`);
    }
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default ${name}Schema;`);
    }
};
exports.writePrismaEnum = writePrismaEnum;
//# sourceMappingURL=writePrismaEnum.js.map