"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCustomError = exports.ZOD_VALID_ERROR_KEYS = exports.ZOD_V3_VALID_ERROR_KEYS = exports.ZOD_V4_VALID_ERROR_KEYS = exports.VALIDATOR_CUSTOM_ERROR_SPLIT_KEYS_REGEX = exports.VALIDATOR_CUSTOM_ERROR_MESSAGE_REGEX = exports.VALIDATOR_CUSTOM_ERROR_REGEX = void 0;
const config_1 = require("../config");
exports.VALIDATOR_CUSTOM_ERROR_REGEX = /(\()(?<object>\{(?<messages>[\w\W\p{Script=Cyrillic}\p{Script=Latin}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}\p{M} ()-.,'ʼ:+\-*#!§$%&/{}[\]=?~><°^|]+)\})(\))/u;
exports.VALIDATOR_CUSTOM_ERROR_MESSAGE_REGEX = /[ ]?"[\w\p{Script=Cyrillic}\p{Script=Latin}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}\p{M} ()-.,'ʼ:+\-*#!§$%&/{}[\]=?~><°^|]+"[,]?[ ]?/gu;
exports.VALIDATOR_CUSTOM_ERROR_SPLIT_KEYS_REGEX = /[\w]+(?=:)/gu;
exports.ZOD_V4_VALID_ERROR_KEYS = ['error'];
exports.ZOD_V3_VALID_ERROR_KEYS = [
    'invalid_type_error',
    'required_error',
    'description',
];
exports.ZOD_VALID_ERROR_KEYS = [
    ...exports.ZOD_V4_VALID_ERROR_KEYS,
    ...exports.ZOD_V3_VALID_ERROR_KEYS,
];
const validateCustomError = (customError, errorLocation) => {
    var _a, _b;
    const { zodVersion } = (0, config_1.getConfig)();
    const match = customError.match(exports.VALIDATOR_CUSTOM_ERROR_REGEX);
    const messages = (_a = match === null || match === void 0 ? void 0 : match.groups) === null || _a === void 0 ? void 0 : _a['messages'];
    const object = (_b = match === null || match === void 0 ? void 0 : match.groups) === null || _b === void 0 ? void 0 : _b['object'];
    if (!messages)
        return;
    const customErrorKeysArray = messages
        .replace(exports.VALIDATOR_CUSTOM_ERROR_MESSAGE_REGEX, '')
        .match(exports.VALIDATOR_CUSTOM_ERROR_SPLIT_KEYS_REGEX);
    const isValid = customErrorKeysArray === null || customErrorKeysArray === void 0 ? void 0 : customErrorKeysArray.every((key) => {
        if ((zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) === 4) {
            if (exports.ZOD_V4_VALID_ERROR_KEYS === null || exports.ZOD_V4_VALID_ERROR_KEYS === void 0 ? void 0 : exports.ZOD_V4_VALID_ERROR_KEYS.includes(key)) {
                return true;
            }
            if (exports.ZOD_V3_VALID_ERROR_KEYS === null || exports.ZOD_V3_VALID_ERROR_KEYS === void 0 ? void 0 : exports.ZOD_V3_VALID_ERROR_KEYS.includes(key)) {
                console.warn(`[@zod generator warning]: Custom error key '${key}' is not valid for zod v4. Please use \`error\` key instead! ${errorLocation}`);
                return true;
            }
        }
        if ((zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) === 3) {
            if (exports.ZOD_V3_VALID_ERROR_KEYS === null || exports.ZOD_V3_VALID_ERROR_KEYS === void 0 ? void 0 : exports.ZOD_V3_VALID_ERROR_KEYS.includes(key)) {
                return true;
            }
            if (exports.ZOD_V4_VALID_ERROR_KEYS === null || exports.ZOD_V4_VALID_ERROR_KEYS === void 0 ? void 0 : exports.ZOD_V4_VALID_ERROR_KEYS.includes(key)) {
                console.warn(`[@zod generator warning]: Custom error key '${key}' is not valid for zod v3. Please upgrade to zod v4! Please use \`error\` key instead! ${errorLocation}`);
                return true;
            }
        }
        throw new Error(`[@zod generator error]: Custom error key '${key}' is not valid. Please check for typos! ${errorLocation}`);
    });
    return isValid ? object : undefined;
};
exports.validateCustomError = validateCustomError;
//# sourceMappingURL=validateCustomError.js.map