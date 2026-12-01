"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtendedDMMFFieldValidatorString = void 0;
const _07_extendedDMMFFieldValidatorMap_1 = require("./07_extendedDMMFFieldValidatorMap");
const ISO_VALIDATOR_MAP = [
    ['isoDatetime', 'iso.datetime'],
    ['isoDate', 'iso.date'],
    ['isoTime', 'iso.time'],
    ['isoDuration', 'iso.duration'],
    ['datetime', 'iso.datetime'],
    ['date', 'iso.date'],
    ['time', 'iso.time'],
    ['duration', 'iso.duration'],
];
class ExtendedDMMFFieldValidatorString extends _07_extendedDMMFFieldValidatorMap_1.ExtendedDMMFFieldValidatorMap {
    constructor(field, modelName) {
        super(field, modelName);
        Object.defineProperty(this, "zodValidatorString", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "isTopLevelValidator", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.zodValidatorString = this._getZodValidatorString();
        this.isTopLevelValidator = this._isTopLevelValidator();
    }
    _getZodValidatorString() {
        if (!this._validatorType || this._validatorType === 'custom')
            return this._defaultValidatorString;
        const zodValidatorString = this._validatorIsValid()
            ? this._getZodValidatorStringWithoutArray()
            : this.zodValidatorString;
        if (zodValidatorString) {
            return this._transformIsoValidators(zodValidatorString);
        }
        return zodValidatorString;
    }
    _isTopLevelValidator() {
        if (!this.zodValidatorString)
            return false;
        const topLevelValidator = this.zodValidatorString.split('.')[1];
        if (_07_extendedDMMFFieldValidatorMap_1.STRING_FORMAT_VALIDATOR_REGEX_MAP_KEYS.some((key) => topLevelValidator.startsWith(key)) ||
            topLevelValidator === 'iso') {
            return true;
        }
        return false;
    }
    _getZodValidatorStringWithoutArray() {
        var _a;
        return (_a = this._getZodValidatorListWithoutArray()) === null || _a === void 0 ? void 0 : _a.join('');
    }
    _transformIsoValidators(zodValidatorString) {
        var _a, _b;
        const matchedValidator = (_b = (_a = zodValidatorString.match(_07_extendedDMMFFieldValidatorMap_1.STRING_FORMAT_VALIDATOR_ISO_MESSAGE_REGEX)) === null || _a === void 0 ? void 0 : _a.groups) === null || _b === void 0 ? void 0 : _b['validator'];
        if (matchedValidator) {
            return zodValidatorString.replace(matchedValidator, (entry) => {
                var _a;
                return (((_a = ISO_VALIDATOR_MAP.find((map) => entry.includes(map[0]))) === null || _a === void 0 ? void 0 : _a[1]) ||
                    entry[1]);
            });
        }
        return zodValidatorString;
    }
}
exports.ExtendedDMMFFieldValidatorString = ExtendedDMMFFieldValidatorString;
//# sourceMappingURL=08_extendedDMMFFieldValidatorString.js.map