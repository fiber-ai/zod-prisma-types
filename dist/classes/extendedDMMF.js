"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExtendedDMMF = exports.ExtendedDMMFSingleton = exports.ExtendedDMMF = void 0;
const extendedDMMFDatamodel_1 = require("./extendedDMMFDatamodel");
const extendedDMMFMappings_1 = require("./extendedDMMFMappings");
const extendedDMMFSchema_1 = require("./extendedDMMFSchema");
class ExtendedDMMF {
    constructor(dmmf) {
        Object.defineProperty(this, "datamodel", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "schema", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "mappings", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "imports", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "customImports", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.datamodel = this._getExtendedDatamodel(dmmf);
        this.schema = this._getExtendedSchema(dmmf);
        this.mappings = this._getExtendedMappings(dmmf);
        this.imports = this._getImports();
        this.customImports = this._getModelImports();
    }
    _getExtendedDatamodel({ datamodel }) {
        return new extendedDMMFDatamodel_1.ExtendedDMMFDatamodel(datamodel);
    }
    _getExtendedSchema(dmmf) {
        return new extendedDMMFSchema_1.ExtendedDMMFSchema(dmmf.schema, this.datamodel);
    }
    _getImports() {
        return new Set(this.datamodel.models.map((model) => [...model.imports]).flat());
    }
    _getModelImports() {
        return new Set(this.datamodel.models.map((model) => [...model.modelImports]).flat());
    }
    _getExtendedMappings(dmmf) {
        return new extendedDMMFMappings_1.ExtendedDMMFMappings(dmmf.mappings);
    }
}
exports.ExtendedDMMF = ExtendedDMMF;
class ExtendedDMMFSingleton {
    constructor() {
        throw new Error('ExtendedDMMFSingleton is a singleton - use initialize() instead');
    }
    static initialize(dmmf) {
        if (this.instance) {
            throw new Error('ExtendedDMMF already initialized');
        }
        this.instance = new ExtendedDMMF(dmmf);
    }
    static getInstance() {
        if (!this.instance) {
            throw new Error('ExtendedDMMF not initialized');
        }
        return this.instance;
    }
    static isInitialized() {
        return this.instance !== null;
    }
    static reset() {
        this.instance = null;
    }
}
exports.ExtendedDMMFSingleton = ExtendedDMMFSingleton;
Object.defineProperty(ExtendedDMMFSingleton, "instance", {
    enumerable: true,
    configurable: true,
    writable: true,
    value: null
});
const getExtendedDMMF = () => ExtendedDMMFSingleton.getInstance();
exports.getExtendedDMMF = getExtendedDMMF;
//# sourceMappingURL=extendedDMMF.js.map