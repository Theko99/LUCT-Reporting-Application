const axios = require('axios');

async function testLogin() {
  try {
    console.log('Testing login with lecturer.tema@luct.ac.ls...');
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'lecturer.tema@luct.ac.ls',
      password: 'test'
    });
    console.log('Login response:', response.data);
  } catch (error) {
    console.log('Login failed:', error.response?.data || error.message);
  }
}

testLogin();
