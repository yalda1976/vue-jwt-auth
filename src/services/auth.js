const MOCK_USERS = {
  "user@test.com": { password: "user123", role: "user" },
  "admin@test.com": { password: "admin123", role: "admin" },
};

const TOKEN_KEY = "jwt_token";
const USER_KEY = "user_data";

export const authService = {
  login(email, password) {
    const user = MOCK_USERS[email];

    if (!user || user.password !== password) {
      return { success: false, message: "Invalid credentials" };
    }

    const token = `fake_jwt_${email}_${Date.now()}`;
    const userData = { email, role: user.role };

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));

    return { success: true, token, user: userData };
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated() {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser() {
    const userData = localStorage.getItem(USER_KEY);
    return userData ? JSON.parse(userData) : null;
  },

  hasRole(role) {
    const user = this.getUser();
    return user && user.role === role;
  },
};
