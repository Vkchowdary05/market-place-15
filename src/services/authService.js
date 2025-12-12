const { User, Seller, Customer, Salesman, DeliveryPerson } = require('../models');
const { generateToken } = require('../utils/jwt');

const register = async (userData, roleData) => {
  const { email, password, role } = userData;

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error('Email already registered');
  }

  const user = await User.create({ email, password, role });

  let profile;
  switch (role) {
    case 'seller':
      profile = await Seller.create({ ...roleData, userId: user.id });
      break;
    case 'customer':
      profile = await Customer.create({ ...roleData, userId: user.id });
      break;
    case 'salesman':
      profile = await Salesman.create({ ...roleData, userId: user.id });
      break;
    case 'delivery_person':
      profile = await DeliveryPerson.create({ ...roleData, userId: user.id });
      break;
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = generateToken({ id: user.id, type: 'refresh' }, '30d');

  return { user, profile, token, refreshToken };
};

const login = async (email, password) => {
  const user = await User.findOne({ where: { email } });

  if (!user || !user.isActive) {
    throw new Error('Invalid credentials');
  }

  const isValid = await user.validatePassword(password);
  if (!isValid) {
    throw new Error('Invalid credentials');
  }

  let profile;
  switch (user.role) {
    case 'seller':
      profile = await Seller.findOne({ where: { userId: user.id } });
      break;
    case 'customer':
      profile = await Customer.findOne({ where: { userId: user.id } });
      break;
    case 'salesman':
      profile = await Salesman.findOne({ where: { userId: user.id } });
      break;
    case 'delivery_person':
      profile = await DeliveryPerson.findOne({ where: { userId: user.id } });
      break;
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = generateToken({ id: user.id, type: 'refresh' }, '30d');

  return { user, profile, token, refreshToken };
};

const refreshToken = async (refreshTokenString) => {
  const { verifyToken } = require('../utils/jwt');
  const decoded = verifyToken(refreshTokenString);

  if (!decoded || decoded.type !== 'refresh') {
    throw new Error('Invalid refresh token');
  }

  const user = await User.findByPk(decoded.id);
  if (!user || !user.isActive) {
    throw new Error('User not found or inactive');
  }

  let profile;
  switch (user.role) {
    case 'seller':
      profile = await Seller.findOne({ where: { userId: user.id } });
      break;
    case 'customer':
      profile = await Customer.findOne({ where: { userId: user.id } });
      break;
    case 'salesman':
      profile = await Salesman.findOne({ where: { userId: user.id } });
      break;
    case 'delivery_person':
      profile = await DeliveryPerson.findOne({ where: { userId: user.id } });
      break;
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = generateToken({ id: user.id, type: 'refresh' }, '30d');

  return { user, profile, token, refreshToken };
};

module.exports = { register, login, refreshToken };