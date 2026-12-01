"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeZodImport = void 0;
const config_1 = require("../config");
const writeZodImport = (writeImport) => {
    const { zodVersion } = (0, config_1.getConfig)();
    if ((zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) === 4) {
        return writeImport('{ z }', 'zod');
    }
    if ((zodVersion === null || zodVersion === void 0 ? void 0 : zodVersion.major) === 3) {
        return writeImport('{ z }', 'zod');
    }
};
exports.writeZodImport = writeZodImport;
//# sourceMappingURL=writeZodImport.js.map