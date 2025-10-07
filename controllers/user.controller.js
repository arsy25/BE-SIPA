const UserModel = require('../models/user.model');
const { hashPassword, comparePassword } = require('../utils/bcrypt.utils');
const { generateToken } = require('../utils/jwt.utils');


// Register User (createUser)
const register = async (req, res) => {
  try {
    const { name, email, username, phone, password, role } = req.body;

    // Validasi semua field wajib
    if (!name || !email || !username || !phone || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const hashed = await hashPassword(password);

    const insertId = await UserModel.createUser({ name, email, username, phone, password: hashed, role });

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: insertId, name, email, username, phone, role }
    });
  } catch (err) {
    // Tangani error duplicate entry (unique keys pada email/username/phone)
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email, username, or phone already exists' });
    }
    console.error('Error in register:', err);
    res.status(500).json({ message: 'Failed to register user', error: err.message });
  }
};


// Login (findUserByIdentifier + comparePassword + generateToken)
const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'Identifier and password are required' });
    }

    const user = await UserModel.findUserByIdentifier(identifier);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await comparePassword(password, user.password);

    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken({ id_user: user.id_user, role: user.role });

    res.status(200).json({
      message: 'Login successful',
      token,
      pengguna: {
        id_user: user.id_user,
        name: user.name,
        email: user.email,
        username: user.username,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Error in login:', err);
    res.status(500).json({ message: 'Failed to login', error: err.message });
  }
};


// Count users where role = 'user' (countUsersWithUserRole)
const countUsers = async (req, res) => {
  try {
    const count = await UserModel.countUsersWithUserRole();

    res.status(200).json({
      message: "Count of users with role 'user'",
      count,
    });
  } catch (err) {
    console.error('Error in countUsers:', err);
    res.status(500).json({ message: 'Failed to count users', error: err.message });
  }
};


// Get single user by ID (getUserById)
const getUser = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'User ID parameter is required' });

    const user = await UserModel.getUserById(id);
    if (!user) return res.status(404).json({ message: `User with ID ${id} not found` });

    res.status(200).json({
      message: 'User found',
      user,
    });
  } catch (err) {
    console.error('Error in getUser:', err);
    res.status(500).json({ message: 'Failed to fetch user', error: err.message });
  }
};


// Get all users (getUsers)
const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.getUsers();
    res.status(200).json({
      message: 'List of users',
      count: users.length,
      users,
    });
  } catch (err) {
    console.error('Error in getAllUsers:', err);
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};


// Update user info except password (updateUser)
const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'User ID parameter is required' });

    const { name, email, username, phone, role } = req.body;

    if (name === undefined && email === undefined && username === undefined && phone === undefined && role === undefined) {
      return res.status(400).json({ message: 'At least one field required to update' });
    }

    const affected = await UserModel.updateUser(id, { name, email, username, phone, role });
    if (affected === 0) return res.status(404).json({ message: `User with ID ${id} not found or no changes` });

    res.status(200).json({ message: 'User updated successfully' });
  } catch (err) {
    console.error('Error in updateUser:', err);
    res.status(500).json({ message: 'Failed to update user', error: err.message });
  }
};


// Update user password (updateUserPassword)
const updateUserPassword = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'User ID parameter is required' });

    const { password } = req.body;
    if (!password) return res.status(400).json({ message: 'Password is required' });

    const hashed = await hashPassword(password);
    const affected = await UserModel.updateUserPassword(id, hashed);
    if (affected === 0) return res.status(404).json({ message: `User with ID ${id} not found` });

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error('Error in updateUserPassword:', err);
    res.status(500).json({ message: 'Failed to update password', error: err.message });
  }
};


// Delete user (deleteUser)
const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: 'User ID parameter is required' });

    const affected = await UserModel.deleteUser(id);
    if (affected === 0) return res.status(404).json({ message: `User with ID ${id} not found` });

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error in deleteUser:', err);
    res.status(500).json({ message: 'Failed to delete user', error: err.message });
  }
};


module.exports = {
  register,
  login,
  countUsers,
  getUser,
  getAllUsers,
  updateUser,
  updateUserPassword,
  deleteUser,
};
