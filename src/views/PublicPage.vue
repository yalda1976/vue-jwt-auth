<template>
 <div class="page-container">
  <div class="content">
   <h1>Public Page</h1>
   <p>This page is accessible to everyone, no login required.</p>
   <router-link to="/login" class="btn">Go to Login</router-link>
  </div>
 </div>
</template>

<script>
export default {
 name: 'PublicPage'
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
 margin-bottom: 2rem;
 font-size: 1.1rem;
}

.btn {
 display: inline-block;
 padding: 0.75rem 2rem;
 background: #667eea;
 color: white;
 text-decoration: none;
 border-radius: 4px;
 transition: background 0.3s;
}

.btn:hover {
 background: #5568d3;
}
</style>