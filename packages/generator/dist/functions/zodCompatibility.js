"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeZodImport = writeZodImport;
exports.createScalarSchema = createScalarSchema;
exports.createCoercedScalarSchema = createCoercedScalarSchema;
exports.buildObjectOptions = buildObjectOptions;
exports.buildValidatorCall = buildValidatorCall;
exports.combineObjectSchemas = combineObjectSchemas;
exports.wrapAsRecursiveZodType = wrapAsRecursiveZodType;
function writeZodImport(writeImport) {
    writeImport('{ z }', 'zod/v4/core');
}
function createScalarSchema(type, customErrors) {
    const args = customErrors ? customErrors : '';
    return `z.${type}(${args})`;
}
function createCoercedScalarSchema(type, customErrors) {
    const args = customErrors ? customErrors : '';
    return `z.coerce.${type}(${args})`;
}
function buildObjectOptions(options) {
    const parts = [];
    if (options.required_error !== undefined) {
        parts.push(`required_error: ${options.required_error}`);
    }
    if (options.invalid_type_error !== undefined) {
        parts.push(`invalid_type_error: ${options.invalid_type_error}`);
    }
    if (options.description !== undefined) {
        parts.push(`description: ${options.description}`);
    }
    if (parts.length === 0)
        return '';
    return `{ ${parts.join(', ')} }`;
}
function buildValidatorCall(_kind, key, args) {
    return `.${key}(${args})`;
}
function combineObjectSchemas(leftSchemaExpr, rightSchemaExpr, mode) {
    if (mode === 'merge')
        return `${leftSchemaExpr}.merge(${rightSchemaExpr})`;
    return `${leftSchemaExpr}.and(${rightSchemaExpr})`;
}
function wrapAsRecursiveZodType(schemaExpr) {
    return schemaExpr;
}
//# sourceMappingURL=zodCompatibility.js.map