"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeNullableJsonValue = void 0;
const __1 = require("..");
const config_1 = require("../../config");
const writeNullableJsonValue = ({ fileWriter: { writer, writeImport }, getSingleFileContent = false, }) => {
    const { useMultipleFiles } = (0, config_1.getConfig)();
    if (useMultipleFiles && !getSingleFileContent) {
        (0, __1.writeZodImport)(writeImport);
        writeImport('transformJsonNull', './transformJsonNull');
        writeImport('JsonValueSchema', './JsonValueSchema');
    }
    writer
        .blankLine()
        .writeLine(`export const NullableJsonValue = z`)
        .withIndentationLevel(1, () => {
        writer
            .writeLine(`.union([JsonValueSchema, z.literal('DbNull'), z.literal('JsonNull')])`)
            .writeLine('.nullable()')
            .writeLine(`.transform((v) => transformJsonNull(v));`);
    })
        .blankLine()
        .writeLine(`export type NullableJsonValueType = z.infer<typeof NullableJsonValue>;`);
    if (useMultipleFiles && !getSingleFileContent) {
        writer.blankLine().writeLine(`export default NullableJsonValue;`);
    }
};
exports.writeNullableJsonValue = writeNullableJsonValue;
//# sourceMappingURL=writeNullableJsonValue.js.map