"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSpecialType = void 0;
const config_1 = require("../../config");
const writeSpecialType = (writer, { inputType, isOptional, isNullable, writeComma = true, zodCustomErrors, zodCustomValidatorString, }) => {
    if (!inputType.isSpecialType())
        return;
    const { addInputTypeValidation, decimalJSInstalled, isPrismaClientGenerator, prismaVersion, } = (0, config_1.getConfig)();
    if (zodCustomValidatorString && addInputTypeValidation) {
        return writer
            .write(zodCustomValidatorString)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    if (inputType.isDecimalType) {
        if (inputType.isList) {
            return writer
                .write(`z.union([`)
                .write(`z.number().array(),`)
                .write(`z.string().array(),`)
                .conditionalWrite(decimalJSInstalled, `z.instanceof(Decimal).array(),`)
                .conditionalWrite(isPrismaClientGenerator, `z.instanceof(PrismaDecimal).array(),`)
                .conditionalWrite(!isPrismaClientGenerator, `z.instanceof(Prisma.Decimal).array(),`)
                .write(`DecimalJsLikeSchema.array(),`)
                .write(`]`)
                .conditionalWrite(!!zodCustomErrors, `, ${zodCustomErrors}`)
                .write(`)`)
                .write(`.refine((v) => `)
                .write(`Array.isArray(v) && (v as any[]).every((v) => isValidDecimalInput(v)),`)
                .write(` { message: 'Must be a Decimal' })`)
                .conditionalWrite(isOptional, `.optional()`)
                .conditionalWrite(isNullable, `.nullable()`)
                .conditionalWrite(writeComma, `,`);
        }
        return writer
            .write(`z.union([`)
            .write(`z.number(),`)
            .write(`z.string(),`)
            .conditionalWrite(decimalJSInstalled, `z.instanceof(Decimal),`)
            .conditionalWrite(isPrismaClientGenerator, `z.instanceof(PrismaDecimal),`)
            .conditionalWrite(!isPrismaClientGenerator, `z.instanceof(Prisma.Decimal),`)
            .write(`DecimalJsLikeSchema,`)
            .write(`]`)
            .conditionalWrite(!!zodCustomErrors, `, ${zodCustomErrors}`)
            .write(`)`)
            .write(`.refine((v) => isValidDecimalInput(v),`)
            .write(` { message: 'Must be a Decimal' })`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    if (inputType.isJsonType) {
        return (writer
            .write(`InputJsonValueSchema`)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`));
    }
    if (inputType.isBytesType) {
        return writer
            .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) && prismaVersion.major >= 6) ||
            prismaVersion === undefined, `z.instanceof(Uint8Array<ArrayBuffer>)`)
            .conditionalWrite((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 || (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 4, `z.instanceof(Buffer)`)
            .conditionalWrite(inputType.isList, `.array()`)
            .conditionalWrite(isOptional, `.optional()`)
            .conditionalWrite(isNullable, `.nullable()`)
            .conditionalWrite(writeComma, `,`);
    }
    return writer
        .write(`z.null(),`)
        .conditionalWrite(!isOptional, `.optional()`)
        .conditionalWrite(isNullable, `.nullable()`)
        .conditionalWrite(writeComma, `,`);
};
exports.writeSpecialType = writeSpecialType;
//# sourceMappingURL=writeSpecialType.js.map