import { createRouter, createWebHistory } from "vue-router";
import { authService } from "../services/auth";
import LoginPage from "../views/LoginPage.vue";
import PublicPage from "../views/PublicPage.vue";
import DashboardPage from "../views/DashboardPage.vue";
import AdminPage from "../views/AdminPage.vue";

const routes = [
  {
    path: "/",
    name: "Public",
    component: PublicPage,
  },
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: DashboardPage,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin",
    name: "Admin",
    component: AdminPage,
    meta: { requiresAuth: true, requiresRole: "admin" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = authService.isAuthenticated();
  const requiresAuth = to.meta.requiresAuth;
  const requiresRole = to.meta.requiresRole;

  if (requiresAuth && !isAuthenticated) {
    next("/login");
  } else if (requiresRole && !authService.hasRole(requiresRole)) {
    next("/dashboard");
  } else if (to.path === "/login" && isAuthenticated) {
    next("/dashboard");
  } else {
    next();
  }
});

export default router;
