export const login = (username, password) => {
  if (username === 'admin' && password === 'admin123') {
    if (typeof window !== 'undefined') {
      localStorage.setItem('logged_in', 'true');
      localStorage.setItem('username', username);
    }
    return true;
  }
  return false;
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('logged_in');
    localStorage.removeItem('username');
  }
};

export const isAuthenticated = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('logged_in') === 'true';
  }
  return false;
};

export const getUsername = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('username') || '';
  }
  return '';
};
