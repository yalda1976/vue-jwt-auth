<template>
 <div class="page-container">
  <div class="content">
   <h1>Dashboard</h1>
   <p>Welcome, {{ user?.email }}!</p>
   <p>Role: <strong>{{ user?.role }}</strong></p>
   <p>This is a protected page - only authenticated users can access it.</p>
   <div class="info-box">
    <p>⚠️ You will be automatically logged out after 5 minutes of inactivity.</p>
    <p>Move your mouse or press any key to reset the timer.</p>
   </div>
  </div>
 </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { authService } from '../services/auth'

export default {
 name: 'DashboardPage',
 setup() {
  const user = ref(null)

  onMounted(() => {
   user.value = authService.getUser()
  })

  return {
   user
  }
 }
}
</script>

<style scoped>

.page-container {
 display: flex;
 justify-content: center;
 align-items: center;
 min-height: 100vh;
 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.content {
 background: white;
 padding: 3rem;
 border-radius: 8px;
 box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
 text-align: center;
 max-width: 500px;
}

h1 {
 color: #333;
 margin-bottom: 1rem;
}

p {
 color: #666;
 margin-bottom: 1rem;
 font-size: 1.1rem;
}

strong {
 color: #11998e;
 text-transform: uppercase;
}

.info-box {
 margin-top: 2rem;
 padding: 1.5rem;
 background: #fff3cd;
 border-left: 4px solid #ffc107;
 border-radius: 4px;
}

.info-box p {
 margin: 0.5rem 0;
 font-size: 0.95rem;
 color: #856404;
}
</style>