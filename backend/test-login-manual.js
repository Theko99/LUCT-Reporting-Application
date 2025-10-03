const axios = require('axios');

async function testLogin() {
  try {
    console.log('Testing login with lecturer.tema@luct.ac.ls...');

    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'lecturer.tema@luct.ac.ls',
      password: 'password'
    });

    console.log('Login successful:', response.data);
  } catch (error) {
    console.error('Login failed:', error.response ? error.response.data : error.message);
  }
}

testLogin();
