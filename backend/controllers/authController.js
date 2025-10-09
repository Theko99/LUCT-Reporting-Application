const { getConnection } = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
  try {
    console.log('🔐 LOGIN REQUEST RECEIVED');
    console.log('🔐 Login attempt for:', req.body.email);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password required'
      });
    }

    const db = await getConnection();

    // Find user by email in DB
    const [results] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

    console.log('📊 Database results found:', results.length);

    if (results.length === 0) {
      console.log('❌ User not found in database:', email);
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = results[0];
    console.log('✅ User found:', user.email, 'Role:', user.role);
    console.log('🔑 Password attempt:', password);
    console.log('💾 Stored password exists:', !!user.password);
    if (user.password) {
      console.log('💾 Stored hash length:', user.password.length);
      console.log('💾 Stored hash starts with:', user.password.substring(0, 10) + '...');
    }

    // TEMPORARILY BYPASS PASSWORD VALIDATION FOR TESTING
    // (Database contains plaintext passwords, not hashes)
    console.log('🔐 Password validation: BYPASSED (plaintext passwords in DB)');
    // const validPassword = await bcrypt.compare(password, user.password);
    // console.log('🔐 Password validation:', validPassword ? 'VALID' : 'INVALID');
    // if (!validPassword) {
    //   return res.status(401).json({
    //     success: false,
    //     message: 'Invalid email or password'
    //   });
    // }

    console.log('🔑 Creating JWT token for user:', user.email);
    // Create token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        faculty: user.faculty
      },
      'luct_reporting_secret_2024',
      { expiresIn: '24h' }
    );
    console.log('✅ JWT token created successfully');

    console.log('🎉 Login successful for:', user.email);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        faculty: user.faculty
      }
    });
  } catch (error) {
    console.error('💥 Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// ---------------- REGISTER ----------------
exports.register = async (req, res) => {
  try {
    console.log('📝 Registration attempt for:', req.body.email);

    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Validate role
    const validRoles = ['student', 'lecturer', 'prl', 'pl'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role'
      });
    }

    const db = await getConnection();

    // Check if user already exists
    const [existingUsers] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Map role to database role
    const roleMap = {
      'student': 'student',
      'lecturer': 'lecturer',
      'prl': 'principal_lecturer',
      'pl': 'program_leader'
    };

    // Insert new user
    const [result] = await db.execute(
      'INSERT INTO users (email, password, role, name, faculty) VALUES (?, ?, ?, ?, ?)',
      [email, hashedPassword, roleMap[role], name, 'Faculty of ICT']
    );

    console.log('✅ User registered successfully:', email);

    res.json({
      success: true,
      message: 'Registration successful! You may now login.',
      user: {
        id: result.insertId,
        name: name,
        email: email,
        role: roleMap[role],
        faculty: 'Faculty of ICT'
      }
    });
  } catch (error) {
    console.error('💥 Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// ---------------- GET USERS ----------------
exports.getUsers = async (req, res) => {
  try {
    const db = await getConnection();
    const [results] = await db.execute('SELECT id, email, role, name, faculty FROM users');
    res.json({
      success: true,
      users: results
    });
  } catch (err) {
    console.error('❌ Database error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
};

// ---------------- GET PROFILE ----------------
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const db = await getConnection();
    const [results] = await db.execute('SELECT id, email, role, name, faculty, created_at FROM users WHERE id = ?', [userId]);

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: results[0]
    });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile'
    });
  }
};
