const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/APMS', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

async function createAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@apms.com' });
    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      return;
    }

    // Use a strong password (change this after first login)
    const password = 'Admin@2024!';
    const hashedPassword = await bcrypt.hash(password, 12);

    const adminUser = new User({
      name: 'APMS Administrator',
      email: 'admin@apms.com',
      password: hashedPassword,
      role: 'admin',
      company: { name: 'Zamfara State Government', businessType: 'Public Limited Company' },
      phone: '+234 800 000 0000',
      address: 'Government House, Gusau, Zamfara State',
      status: 'approved',
      emailVerified: true
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@apms.com');
    console.log('Password:', password);
    
  } catch (error) {
    console.error('Error creating admin:', error);
  } finally {
    mongoose.connection.close();
  }
}

createAdmin(); 