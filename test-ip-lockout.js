const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/v1';

async function testIpLockout() {
  console.log('🧪 Testing IP Lockout...\n');
  
  try {
    // Test 1: Multiple failed login attempts from same IP
    console.log('1. Making multiple failed login attempts from same IP...');
    
    for (let i = 1; i <= 5; i++) {
      try {
        await axios.post(`${BASE_URL}/user/login`, {
          email: `test${i}@example.com`,
          password: 'wrongpassword'
        });
      } catch (error) {
        console.log(`   Attempt ${i}: Failed login (expected)`);
      }
    }
    
    // Test 2: Try one more login attempt to trigger IP block
    console.log('\n2. Testing IP block trigger...');
    try {
      await axios.post(`${BASE_URL}/user/login`, {
        email: 'test@example.com',
        password: 'wrongpassword'
      });
    } catch (error) {
      if (error.response?.data?.message?.includes('IP blocked')) {
        console.log('   ✅ IP block triggered successfully');
      } else {
        console.log('   ❌ IP block not triggered');
      }
    }
    
    console.log('\n✅ IP Lockout test completed');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testIpLockout(); 