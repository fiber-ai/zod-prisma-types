"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeDecimal = void 0;
const _1 = require(".");
const config_1 = require("../../config");
const writeDecimal = ({ writer, field, model, writeOptionalDefaults = false, }) => {
    const { isPrismaClientGenerator } = (0, config_1.getConfig)();
    const decimalTypeName = isPrismaClientGenerator
        ? 'PrismaDecimal'
        : 'Prisma.Decimal';
    writer
        .conditionalWrite(field.omitInModel(), '// omitted: ')
        .write(`${field.formattedNames.original}: `)
        .write(`z.instanceof(${decimalTypeName}, { message: "Field '${field.formattedNames.original}' must be a Decimal. Location: ['Models', '${model.formattedNames.original}']"`)
        .write(`})`);
    (0, _1.writeFieldAdditions)({ writer, field, writeOptionalDefaults });
};
exports.writeDecimal = writeDecimal;
//# sourceMappingURL=writeModelDecimal.js.map