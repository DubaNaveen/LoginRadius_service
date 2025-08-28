const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/v1';

async function testUserBlocking() {
  console.log('🧪 Testing User Blocking...\n');
  
  try {
    // Test 1: Register a user for blocking test
    console.log('1. Registering a user for blocking test...');
    const testUser = {
      email: 'blocktest@example.com',
      password: 'testpassword123'
    };
    
    try {
      await axios.post(`${BASE_URL}/user/register`, testUser);
      console.log('   ✅ User registered successfully');
    } catch (error) {
      if (error.response?.data?.message?.includes('already registered')) {
        console.log('   ℹ️  User already exists (continuing with blocking test)');
      } else {
        throw error;
      }
    }
    
    // Test 2: Multiple failed login attempts to trigger user block
    console.log('\n2. Making multiple failed login attempts to trigger user block...');
    
    for (let i = 1; i <= 5; i++) {
      try {
        await axios.post(`${BASE_URL}/user/login`, {
          email: testUser.email,
          password: 'wrongpassword'
        });
      } catch (error) {
        console.log(`   Attempt ${i}: Failed login (expected)`);
      }
    }
    
    // Test 3: Try one more login attempt to trigger user block
    console.log('\n3. Testing user block trigger...');
    try {
      await axios.post(`${BASE_URL}/user/login`, {
        email: testUser.email,
        password: 'wrongpassword'
      });
    } catch (error) {
      if (error.response?.data?.message?.includes('blocked') || 
          error.response?.data?.message?.includes('suspended')) {
        console.log('   ✅ User block triggered successfully');
        console.log(`   Message: ${error.response.data.message}`);
      } else {
        console.log('   ❌ User block not triggered');
      }
    }
    
    // Test 4: Try correct password while blocked
    console.log('\n4. Testing login with correct password while blocked...');
    try {
      await axios.post(`${BASE_URL}/user/login`, testUser);
    } catch (error) {
      if (error.response?.data?.message?.includes('blocked') || 
          error.response?.data?.message?.includes('suspended')) {
        console.log('   ✅ User correctly blocked even with correct password');
      } else {
        console.log('   ❌ User should be blocked');
      }
    }
    
    console.log('\n✅ User Blocking test completed');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testUserBlocking(); 