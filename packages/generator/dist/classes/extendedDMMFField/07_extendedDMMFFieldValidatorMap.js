"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtendedDMMFFieldValidatorMap = exports.OBJECT_VALIDATOR_REGEX_MAP = exports.ENUM_VALIDATOR_REGEX_MAP = exports.CUSTOM_VALIDATOR_REGEX_MAP = exports.BIGINT_VALIDATOR_REGEX_MAP = exports.DATE_VALIDATOR_REGEX_MAP = exports.NUMBER_VALIDATOR_REGEX_MAP = exports.STRING_VALIDATOR_REGEX_MAP = exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP_KEYS = exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP = exports.STRING_FORMAT_VALIDATOR_REGEX_MAP_KEYS = exports.STRING_FORMAT_VALIDATOR_REGEX_MAP = exports.ARRAY_VALIDATOR_MESSAGE_REGEX = exports.CUSTOM_OMIT_VALIDATOR_MESSAGE_REGEX = exports.CUSTOM_VALIDATOR_MESSAGE_REGEX = exports.BIGINT_VALIDATOR_MESSAGE_REGEX = exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = exports.DATE_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = exports.NUMBER_VALIDATOR_MESSAGE_REGEX = exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = exports.STRING_VALIDATOR_DATETIME_REGEX = exports.STRING_VALIDATOR_STRING_AND_MESSAGE_REGEX = exports.STRING_VALIDATOR_DESCRIBE_REGEX = exports.STRING_VALIDATOR_REGEX = exports.STRING_FORMAT_VALIDATOR_ISO_MESSAGE_REGEX = exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX = exports.STRING_VALIDATOR_MESSAGE_REGEX = exports.STRING_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = exports.VALIDATOR_KEY_REGEX = void 0;
const _06_extendedDMMFFieldValidatorCustomErrors_1 = require("./06_extendedDMMFFieldValidatorCustomErrors");
exports.VALIDATOR_KEY_REGEX = /(\.(?<validatorKey>[\w]+))/;
exports.STRING_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = /.(?<validator>min|max|length)\((?<number>\d+)([,]\s*)?(?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\)/u;
exports.STRING_VALIDATOR_MESSAGE_REGEX = /.(?<validator>email|uuid|url|httpUrl|hostname|emoji|base64|base64url|hex|jwt|nanoid|cuid|cuid2|ulid|ipv4|ipv6|cidrv4|cidrv6|hash|guid|date|time|duration|datetime|isoDate|isoTime|isoDatetime|isoDuration|toLowerCase|toUpperCase|trim|uppercase|lowercase|normalize|noDefault)(\((?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\))/u;
exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX = /.(?<validator>email|uuid|url|httpUrl|hostname|emoji|base64|base64url|hex|jwt|nanoid|cuid|cuid2|ulid|ipv4|ipv6|cidrv4|cidrv6|hash|guid|date|time|duration|datetime|isoDate|isoTime|isoDatetime|isoDuration)(\((?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\))/u;
exports.STRING_FORMAT_VALIDATOR_ISO_MESSAGE_REGEX = /.(?<validator>isoDate|isoTime|isoDatetime|isoDuration|date|time|datetime|duration)(\((?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\))/u;
exports.STRING_VALIDATOR_REGEX = /.(regex)(\((?<message>.*)\))/;
exports.STRING_VALIDATOR_DESCRIBE_REGEX = /.(describe)(\((?<message>.*)\))/;
exports.STRING_VALIDATOR_STRING_AND_MESSAGE_REGEX = /.(?<validator>startsWith|endsWith|includes)\((?<string>['"][^'"]*['"])([,]\s*)?(?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\)/u;
exports.STRING_VALIDATOR_DATETIME_REGEX = /.(?<validator>datetime)(\((?<message>\{\s*message:\s*['"][^'"]*['"])?(?<offset>[,]?\s*offset:\s*(true|false))?(?<local>[,]?\s*local:\s*(true|false))?(?<precision>[,]?\s*precision:\s*\d+)?\s*\}?\))/u;
exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = /.(?<validator>min|max|gt|gte|lt|lte|multipleOf|step)\((?<number>[-\d.]+)([,]\s*)?(?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\)/u;
exports.NUMBER_VALIDATOR_MESSAGE_REGEX = /.(?<validator>int|int32|positive|nonnegative|negative|nonpositive|finite|noDefault)(\((?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\))/u;
exports.DATE_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = /.(?<validator>min|max)\((?<date>new Date\([^)]*\))([,]\s*)?(?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\)/u;
exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX = /.(?<validator>gt|gte|min|lt|lte|max|multipleOf|step)\((?<number>\w+)([,]\s*)?(?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\)/u;
exports.BIGINT_VALIDATOR_MESSAGE_REGEX = /.(?<validator>positive|nonnegative|negative|nonpositive|array)(\((?<message>\{\s*(?:message|error):\s*['"][^'"]*['"]\s*\})?\))/u;
exports.CUSTOM_VALIDATOR_MESSAGE_REGEX = /.(?<validator>use|array|omit)\((?<pattern>.*)\)/u;
exports.CUSTOM_OMIT_VALIDATOR_MESSAGE_REGEX = /.(?<validator>omit)\((?<pattern>\[[^\]]+\])\)/;
exports.ARRAY_VALIDATOR_MESSAGE_REGEX = /.(?<validator>array)\((?<pattern>.*)\)/u;
exports.STRING_FORMAT_VALIDATOR_REGEX_MAP = {
    email: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    uuid: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    url: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    httpUrl: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    hostname: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    emoji: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    base64: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    base64url: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    hex: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    jwt: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    nanoid: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    cuid: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    cuid2: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    ulid: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    ipv4: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    ipv6: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    cidrv4: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    cidrv6: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    hash: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    guid: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
};
exports.STRING_FORMAT_VALIDATOR_REGEX_MAP_KEYS = Object.keys(exports.STRING_FORMAT_VALIDATOR_REGEX_MAP);
exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP = {
    isoDate: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    isoTime: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    isoDatetime: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    isoDuration: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    date: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    time: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    datetime: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
    duration: exports.STRING_FORMAT_VALIDATOR_MESSAGE_REGEX,
};
exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP_KEYS = Object.keys(exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP);
exports.STRING_VALIDATOR_REGEX_MAP = {
    ...exports.STRING_FORMAT_VALIDATOR_REGEX_MAP,
    ...exports.STRING_FORMAT_VALIDATOR_ISO_REGEX_MAP,
    max: exports.STRING_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    min: exports.STRING_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    length: exports.STRING_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    regex: exports.STRING_VALIDATOR_REGEX,
    includes: exports.STRING_VALIDATOR_STRING_AND_MESSAGE_REGEX,
    startsWith: exports.STRING_VALIDATOR_STRING_AND_MESSAGE_REGEX,
    endsWith: exports.STRING_VALIDATOR_STRING_AND_MESSAGE_REGEX,
    trim: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    toLowerCase: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    toUpperCase: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    uppercase: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    lowercase: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    normalize: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    noDefault: exports.STRING_VALIDATOR_MESSAGE_REGEX,
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
    describe: exports.STRING_VALIDATOR_DESCRIBE_REGEX,
};
exports.NUMBER_VALIDATOR_REGEX_MAP = {
    gt: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    min: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    gte: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    max: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    lt: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    lte: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    multipleOf: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    step: exports.NUMBER_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    int: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    positive: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    nonpositive: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    negative: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    nonnegative: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    finite: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    noDefault: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    int32: exports.NUMBER_VALIDATOR_MESSAGE_REGEX,
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
    describe: exports.STRING_VALIDATOR_DESCRIBE_REGEX,
};
exports.DATE_VALIDATOR_REGEX_MAP = {
    min: exports.DATE_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    max: exports.DATE_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
    describe: exports.STRING_VALIDATOR_DESCRIBE_REGEX,
};
exports.BIGINT_VALIDATOR_REGEX_MAP = {
    gt: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    gte: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    min: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    lt: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    lte: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    max: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    positive: exports.BIGINT_VALIDATOR_MESSAGE_REGEX,
    nonpositive: exports.BIGINT_VALIDATOR_MESSAGE_REGEX,
    negative: exports.BIGINT_VALIDATOR_MESSAGE_REGEX,
    nonnegative: exports.BIGINT_VALIDATOR_MESSAGE_REGEX,
    multipleOf: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    step: exports.BIGINT_VALIDATOR_NUMBER_AND_MESSAGE_REGEX,
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
    describe: exports.STRING_VALIDATOR_DESCRIBE_REGEX,
};
exports.CUSTOM_VALIDATOR_REGEX_MAP = {
    use: exports.CUSTOM_VALIDATOR_MESSAGE_REGEX,
    omit: exports.CUSTOM_OMIT_VALIDATOR_MESSAGE_REGEX,
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
};
exports.ENUM_VALIDATOR_REGEX_MAP = {
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
    describe: exports.STRING_VALIDATOR_DESCRIBE_REGEX,
};
exports.OBJECT_VALIDATOR_REGEX_MAP = {
    array: exports.ARRAY_VALIDATOR_MESSAGE_REGEX,
};
class ExtendedDMMFFieldValidatorMap extends _06_extendedDMMFFieldValidatorCustomErrors_1.ExtendedDMMFFieldValidatorCustomErrors {
    constructor() {
        super(...arguments);
        Object.defineProperty(this, "_validatorMap", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {
                string: (options) => this._validateRegexInMap(exports.STRING_VALIDATOR_REGEX_MAP, options),
                number: (options) => this._validateRegexInMap(exports.NUMBER_VALIDATOR_REGEX_MAP, options),
                date: (options) => this._validateRegexInMap(exports.DATE_VALIDATOR_REGEX_MAP, options),
                bigint: (options) => this._validateRegexInMap(exports.BIGINT_VALIDATOR_REGEX_MAP, options),
                custom: (options) => this._validateRegexInMap(exports.CUSTOM_VALIDATOR_REGEX_MAP, options),
                enum: (options) => this._validateRegexInMap(exports.ENUM_VALIDATOR_REGEX_MAP, options),
                object: (options) => this._validateRegexInMap(exports.OBJECT_VALIDATOR_REGEX_MAP, options),
            }
        });
        Object.defineProperty(this, "_validateRegexInMap", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (validationMap, { pattern, key }) => {
                const validate = validationMap[key];
                if (!validate) {
                    throw new Error(`[@zod generator error]: Validator '${key}' is not valid for type '${this.type}', for specified '@zod.[key] or for 'z.array.[key]'. ${this._errorLocation}`);
                }
                if (validate.test(pattern)) {
                    return true;
                }
                throw new Error(`[@zod generator error]: Could not match validator '${key}' with validatorPattern '${pattern}'. Please check for typos! ${this._errorLocation}`);
            }
        });
    }
    _validatePatternInMap(opts) {
        if (this._validatorType) {
            return this._validatorMap[this._validatorType](opts);
        }
        throw new Error(`[@zod generator error]: Validator '${opts.key}' is not valid for type '${this.type}'. ${this._errorLocation}`);
    }
    _getValidatorKeyFromPattern(pattern) {
        var _a, _b;
        const key = (_b = (_a = pattern.match(exports.VALIDATOR_KEY_REGEX)) === null || _a === void 0 ? void 0 : _a.groups) === null || _b === void 0 ? void 0 : _b['validatorKey'];
        if (key) {
            return key;
        }
        throw new Error(`[@zod generator error]: no matching validator key found in '${pattern}'. ${this._errorLocation}`);
    }
    _validatorIsValid() {
        var _a;
        return Boolean((_a = this._validatorList) === null || _a === void 0 ? void 0 : _a.every((pattern) => this._validatePatternInMap({
            pattern,
            key: this._getValidatorKeyFromPattern(pattern),
        })));
    }
}
exports.ExtendedDMMFFieldValidatorMap = ExtendedDMMFFieldValidatorMap;
//# sourceMappingURL=07_extendedDMMFFieldValidatorMap.js.map