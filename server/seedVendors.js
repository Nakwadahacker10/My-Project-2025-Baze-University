const mongoose = require('mongoose');
const User = require('./models/user');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/apms', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const testSuppliers = [
  {
    name: 'ABC Construction Ltd',
    email: 'info@abcconstruction.com',
    password: 'password123',
    role: 'supplier',
    company: 'ABC Construction Ltd',
    phone: '+234 801 234 5678',
    address: '123 Main Street, Gusau, Zamfara State',
    status: 'pending'
  },
  {
    name: 'Zamfara Roads & Bridges',
    email: 'contact@zamfararoads.com',
    password: 'password123',
    role: 'supplier',
    company: 'Zamfara Roads & Bridges',
    phone: '+234 802 345 6789',
    address: '456 Industrial Avenue, Kaura Namoda, Zamfara State',
    status: 'pending'
  },
  {
    name: 'Golden State Builders',
    email: 'info@goldenstatebuilders.com',
    password: 'password123',
    role: 'supplier',
    company: 'Golden State Builders',
    phone: '+234 803 456 7890',
    address: '789 Construction Road, Talata Mafara, Zamfara State',
    status: 'pending'
  },
  {
    name: 'Healthcare Equipment Supply Co',
    email: 'sales@healthcareequipment.com',
    password: 'password123',
    role: 'supplier',
    company: 'Healthcare Equipment Supply Co',
    phone: '+234 804 567 8901',
    address: '321 Medical Center Drive, Gusau, Zamfara State',
    status: 'pending'
  }
];

async function seedVendors() {
  try {
    // Clear existing suppliers
    await User.deleteMany({ role: 'supplier' });
    console.log('Cleared existing suppliers');

    // Add new test suppliers
    const createdSuppliers = await User.insertMany(testSuppliers);
    console.log(`Created ${createdSuppliers.length} test suppliers`);

    // Display created suppliers
    createdSuppliers.forEach(supplier => {
      console.log(`- ${supplier.company} (${supplier.email}) - Status: ${supplier.status}`);
    });

    console.log('\n✅ Test suppliers seeded successfully!');
    console.log('You can now test the vendor approval functionality.');
    
  } catch (error) {
    console.error('Error seeding vendors:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedVendors(); 