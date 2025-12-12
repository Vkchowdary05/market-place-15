const authService = require('../services/authService');
const { successResponse, errorResponse } = require('../utils/response');

const register = async (req, res, next) => {
  try {
    const { email, password, role, ...roleData } = req.body;

    const result = await authService.register(
      { email, password, role },
      roleData
    );

    return successResponse(res, result, 'Registration successful', 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const result = await authService.login(email, password);

    return successResponse(res, result, 'Login successful');
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};

const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return errorResponse(res, 'Refresh token is required', 400);
    }

    const result = await authService.refreshToken(refreshToken);

    return successResponse(res, result, 'Token refreshed successfully');
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};

module.exports = { register, login, refresh };
