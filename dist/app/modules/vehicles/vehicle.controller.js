"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleController = void 0;
const catchAsync_1 = __importDefault(require("../../utils/catchAsync"));
const sendResponse_1 = __importDefault(require("../../utils/sendResponse"));
const vehicle_service_1 = require("./vehicle.service");
const createVehicle = (0, catchAsync_1.default)(async (req, res) => {
    const result = await vehicle_service_1.VehicleService.createVehicle(req.body);
    (0, sendResponse_1.default)(res, { statusCode: 201, success: true, message: 'Vehicle created successfully', data: result });
});
const getAllVehicles = (0, catchAsync_1.default)(async (req, res) => {
    const result = await vehicle_service_1.VehicleService.getAllVehicles();
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Vehicles retrieved successfully', data: result });
});
const getVehicleById = (0, catchAsync_1.default)(async (req, res) => {
    const result = await vehicle_service_1.VehicleService.getVehicleById(req.params.vehicleId);
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Vehicle retrieved successfully', data: result });
});
const updateVehicle = (0, catchAsync_1.default)(async (req, res) => {
    const result = await vehicle_service_1.VehicleService.updateVehicle(req.params.vehicleId, req.body);
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Vehicle updated successfully', data: result });
});
const deleteVehicle = (0, catchAsync_1.default)(async (req, res) => {
    await vehicle_service_1.VehicleService.deleteVehicle(req.params.vehicleId);
    (0, sendResponse_1.default)(res, { statusCode: 200, success: true, message: 'Vehicle deleted successfully', data: null });
});
exports.VehicleController = {
    createVehicle,
    getAllVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
};
