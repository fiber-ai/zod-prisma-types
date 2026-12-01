"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeBytes = void 0;
const _1 = require(".");
const config_1 = require("../../config");
const writeBytes = ({ writer, field, writeOptionalDefaults = false, }) => {
    const { prismaVersion } = (0, config_1.getConfig)();
    writer
        .conditionalWrite(field.omitInModel(), '// omitted: ')
        .write(`${field.formattedNames.original}: `)
        .conditionalWrite(((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) && prismaVersion.major >= 6) ||
        prismaVersion === undefined, `z.instanceof(Uint8Array<ArrayBuffer>)`)
        .conditionalWrite((prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 5 || (prismaVersion === null || prismaVersion === void 0 ? void 0 : prismaVersion.major) === 4, `z.instanceof(Buffer)`);
    (0, _1.writeFieldAdditions)({ writer, field, writeOptionalDefaults });
};
exports.writeBytes = writeBytes;
//# sourceMappingURL=writeModelBytes.js.map