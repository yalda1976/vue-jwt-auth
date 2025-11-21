<template>
 <div class="page-container">
  <div class="content">
   <h1>Admin Panel</h1>
   <p>Welcome, {{ user?.email }}!</p>
   <p>Role: <strong>{{ user?.role }}</strong></p>
   <p>This page requires admin role access.</p>
  </div>
 </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { authService } from '../services/auth'

export default {
 name: 'AdminPage',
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
 background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.content {
 background: white;
 padding: 3rem;
 border-radius: 8px;
 box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
 text-align: center;
 max-width: 600px;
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
 color: #fa709a;
 text-transform: uppercase;
}

.admin-info {
 margin-top: 2rem;
 padding: 2rem;
 background: #f8f9fa;
 border-radius: 4px;
}

.admin-info h2 {
 color: #333;
 margin-bottom: 1rem;
 font-size: 1.3rem;
}

.admin-info ul {
 list-style: none;
 padding: 0;
}

.admin-info li {
 padding: 0.75rem;
 margin: 0.5rem 0;
 background: white;
 border-radius: 4px;
 color: #555;
}
</style>