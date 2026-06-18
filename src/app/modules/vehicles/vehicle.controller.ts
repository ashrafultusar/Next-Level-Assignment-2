import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { VehicleService } from './vehicle.service';

const createVehicle = catchAsync(async (req, res) => {
    const result = await VehicleService.createVehicle(req.body);
    sendResponse(res, { statusCode: 201, success: true, message: 'Vehicle created successfully', data: result });
});

const getAllVehicles = catchAsync(async (req, res) => {
    const result = await VehicleService.getAllVehicles();
    sendResponse(res, { statusCode: 200, success: true, message: 'Vehicles retrieved successfully', data: result });
});

const getVehicleById = catchAsync(async (req, res) => {
    const result = await VehicleService.getVehicleById(req.params.vehicleId);
    sendResponse(res, { statusCode: 200, success: true, message: 'Vehicle retrieved successfully', data: result });
});

const updateVehicle = catchAsync(async (req, res) => {
    const result = await VehicleService.updateVehicle(req.params.vehicleId, req.body);
    sendResponse(res, { statusCode: 200, success: true, message: 'Vehicle updated successfully', data: result });
});

const deleteVehicle = catchAsync(async (req, res) => {
    await VehicleService.deleteVehicle(req.params.vehicleId);
    sendResponse(res, { statusCode: 200, success: true, message: 'Vehicle deleted successfully', data: null });
});

export const VehicleController = {
    createVehicle,
    getAllVehicles,
    getVehicleById,
    updateVehicle,
    deleteVehicle,
};
