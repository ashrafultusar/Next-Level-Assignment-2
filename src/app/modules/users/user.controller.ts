import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { UserService } from './user.service';

const getAllUsers = catchAsync(async (req, res) => {
    const result = await UserService.getAllUsers();
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Users retrieved successfully',
        data: result,
    });
});

const updateUser = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const result = await UserService.updateUser(userId, req.body, req.user);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'User profile updated successfully',
        data: result,
    });
});

const deleteUser = catchAsync(async (req, res) => {
    const { userId } = req.params;
    await UserService.deleteUser(userId);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'User deleted successfully',
        data: null,
    });
});

export const UserController = {
    getAllUsers,
    updateUser,
    deleteUser,
};
