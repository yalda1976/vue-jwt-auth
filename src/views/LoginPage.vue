<template>
 <div class="login-container">
  <div class="login-box">
   <h1>Login</h1>
   <form @submit.prevent="handleLogin">
    <div class="form-group">
     <label>Email</label>
     <input type="email" v-model="email" required />
    </div>
    <div class="form-group">
     <label>Password</label>
     <input type="password" v-model="password" required />
    </div>
    <button type="submit">Login</button>
    <p v-if="error" class="error">{{ error }}</p>
   </form>
   <div class="credentials">
    <p><strong>Test Credentials:</strong></p>
    <p>User: user@test.com / user123</p>
    <p>Admin: admin@test.com / admin123</p>
   </div>
  </div>
 </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/auth'

export default {
 name: 'LoginPage',
 setup() {
  const router = useRouter()
  const email = ref('')
  const password = ref('')
  const error = ref('')

  const handleLogin = () => {
   const result = authService.login(email.value, password.value)

   if (result.success) {
    router.push('/dashboard')
   } else {
    error.value = result.message
   }
  }

  return {
   email,
   password,
   error,
   handleLogin
  }
 }
}
</script>

<style scoped>
.login-container {
 display: flex;
 justify-content: center;
 align-items: center;
 min-height: 100vh;
 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
 background: white;
 padding: 2rem;
 border-radius: 8px;
 box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
 width: 100%;
 max-width: 400px;
}

h1 {
 margin-bottom: 1.5rem;
 color: #333;
 text-align: center;
}

.form-group {
 margin-bottom: 1rem;
}

label {
 display: block;
 margin-bottom: 0.5rem;
 color: #555;
 font-weight: bold;
}

input {
 width: 100%;
 padding: 0.75rem;
 border: 1px solid #ddd;
 border-radius: 4px;
 font-size: 1rem;
}

input:focus {
 outline: none;
 border-color: #667eea;
}

button {
 width: 100%;
 padding: 0.75rem;
 background: #667eea;
 color: white;
 border: none;
 border-radius: 4px;
 font-size: 1rem;
 cursor: pointer;
 margin-top: 0.5rem;
}

button:hover {
 background: #5568d3;
}

.error {
 color: #e74c3c;
 margin-top: 1rem;
 text-align: center;
}

.credentials {
 margin-top: 2rem;
 padding-top: 1rem;
 border-top: 1px solid #eee;
 font-size: 0.875rem;
 color: #666;
}

.credentials p {
 margin: 0.25rem 0;
}
</style>