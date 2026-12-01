"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPackageVersion = exports.VersionSchema = void 0;
const zod_1 = require("zod");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
exports.VersionSchema = zod_1.z.object({
    major: zod_1.z.number(),
    minor: zod_1.z.number(),
    patch: zod_1.z.number(),
});
const getPackageVersion = (packageName, options) => {
    try {
        const rawData = fs_1.default.readFileSync(path_1.default.join(process.cwd(), 'package.json'), 'utf-8');
        const parsedJsonData = zod_1.z
            .object({ dependencies: zod_1.z.record(zod_1.z.string(), zod_1.z.string()) })
            .parse(JSON.parse(rawData));
        let version = parsedJsonData.dependencies[packageName];
        if (!version) {
            if (options === null || options === void 0 ? void 0 : options.fallbackVersion) {
                console.log('\x1b[33m', `[WARNING] Falling back to default ${options.fallbackVersion.major}.${options.fallbackVersion.minor}.${options.fallbackVersion.patch} because the version of the package ${packageName} could not be determined - make sure it is installed as a dependency and not a devDependency`, '\x1b[37m');
                return options.fallbackVersion;
            }
            throw new Error(`The version of the package ${packageName} could not be determined - make sure it is installed as a dependency and not a devDependency`);
        }
        version = version.replace(/^[\^=~<>*]/, '');
        const [major, minor, patch] = version.split('.').map(Number);
        const parsedVersion = exports.VersionSchema.safeParse({ major, minor, patch });
        if (!parsedVersion.success) {
            if (options === null || options === void 0 ? void 0 : options.fallbackVersion) {
                console.log('\x1b[33m', `[WARNING] Falling back to default ${options.fallbackVersion.major}.${options.fallbackVersion.minor}.${options.fallbackVersion.patch} because of invalid/unknown version of the package "${packageName}" in package.json`, '\x1b[37m');
                return options.fallbackVersion;
            }
            throw new Error(`The version of the package ${packageName} is invalid/unknown in package.json`);
        }
        return parsedVersion.data;
    }
    catch (error) {
        if (error instanceof Error) {
            console.log('\x1b[33m', 'Error reading package.json:', error.message, '\x1b[33m');
        }
        console.log('\x1b[33m', 'Error reading package.json', '\x1b[37m');
        return undefined;
    }
};
exports.getPackageVersion = getPackageVersion;
//# sourceMappingURL=getPackageVersion.js.map