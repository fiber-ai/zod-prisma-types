"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSingleFileImportStatements = void 0;
const _1 = require(".");
const config_1 = require("../config");
const classes_1 = require("../classes");
const writeSingleFileImportStatements = ({ writer, writeImport, }) => {
    const { prismaClientPath, prismaLibraryPath, decimalJSInstalled, isPrismaClientGenerator, } = (0, config_1.getConfig)();
    const dmmf = (0, classes_1.getExtendedDMMF)();
    (0, _1.writeZodImport)(writeImport);
    if (isPrismaClientGenerator) {
        const namesToImport = [];
        if (dmmf.schema.hasJsonTypes) {
            namesToImport.push('JsonValue');
            namesToImport.push('InputJsonValue');
            namesToImport.push('objectEnumValues');
        }
        if (dmmf.schema.hasDecimalTypes) {
            namesToImport.push('Decimal as PrismaDecimal');
            namesToImport.push('DecimalJsLike');
        }
        if (namesToImport.length > 0) {
            writeImport(`{ ${namesToImport.join(', ')} }`, `${prismaLibraryPath}`);
        }
        writeImport(`type { Prisma }`, `${prismaClientPath}`);
    }
    else {
        if (dmmf.schema.hasJsonTypes || dmmf.schema.hasDecimalTypes) {
            writeImport(`{ Prisma }`, `${prismaClientPath}`);
        }
        else {
            writeImport(`type { Prisma }`, `${prismaClientPath}`);
        }
    }
    if (dmmf.schema.hasDecimalTypes && decimalJSInstalled) {
        writeImport(`Decimal`, 'decimal.js');
    }
    if (dmmf.customImports) {
        dmmf.customImports.forEach((statement) => {
            writer.writeLine(statement);
        });
    }
};
exports.writeSingleFileImportStatements = writeSingleFileImportStatements;
//# sourceMappingURL=writeSingleFileImportStatements.js.map