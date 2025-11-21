<template>
  <div id="app">
    <nav v-if="isLoggedIn">
      <router-link to="/">Public</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
      <router-link v-if="isAdmin" to="/admin">Admin</router-link>
      <button @click="logout">Logout</button>
    </nav>
    <router-view @auth-changed="updateAuthState" />
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authService } from './services/auth'

export default {
  name: 'App',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const INACTIVITY_TIMEOUT = 5 * 60 * 1000
    let inactivityTimer = null

    const isLoggedIn = ref(authService.isAuthenticated())
    const isAdmin = ref(authService.hasRole('admin'))

    const updateAuthState = () => {
      isLoggedIn.value = authService.isAuthenticated()
      isAdmin.value = authService.hasRole('admin')
    }

    watch(() => route.path, () => {
      updateAuthState()
    })

    const logout = () => {
      authService.logout()
      updateAuthState()
      router.push('/login')
    }

    const resetInactivityTimer = () => {
      if (!authService.isAuthenticated()) return

      clearTimeout(inactivityTimer)
      inactivityTimer = setTimeout(() => {
        logout()
      }, INACTIVITY_TIMEOUT)
    }

    onMounted(() => {
      updateAuthState()
      resetInactivityTimer()

      window.addEventListener('mousemove', resetInactivityTimer)
      window.addEventListener('keydown', resetInactivityTimer)
      window.addEventListener('click', resetInactivityTimer)
    })

    onUnmounted(() => {
      clearTimeout(inactivityTimer)
      window.removeEventListener('mousemove', resetInactivityTimer)
      window.removeEventListener('keydown', resetInactivityTimer)
      window.removeEventListener('click', resetInactivityTimer)
    })

    return {
      isLoggedIn,
      isAdmin,
      logout,
      updateAuthState
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f5f5f5;
}

#app {
  min-height: 100vh;
}

nav {
  background: #333;
  padding: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.3s;
}

nav a:hover,
nav a.router-link-active {
  background: #555;
}

nav button {
  margin-left: auto;
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

nav button:hover {
  background: #c0392b;
}
</style>