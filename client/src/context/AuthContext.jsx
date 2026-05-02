import { createContext, useContext, useEffect, useReducer } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

const initialState = { user: null, loading: true, error: null };

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_USER':    return { ...state, user: action.payload, loading: false, error: null };
    case 'SET_ERROR':   return { ...state, error: action.payload, loading: false };
    case 'LOGOUT':      return { ...initialState, loading: false };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check if user is already logged in (cookie)
  useEffect(() => {
    api.get('/auth/me')
      .then(res => dispatch({ type: 'SET_USER', payload: res.data.user }))
      .catch(() => dispatch({ type: 'SET_LOADING', payload: false }));
  }, []);

  const register = async (data) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const res = await api.post('/auth/register', data);
    dispatch({ type: 'SET_USER', payload: res.data.user });
    return res.data;
  };

  const login = async (data) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const res = await api.post('/auth/login', data);
    dispatch({ type: 'SET_USER', payload: res.data.user });
    return res.data;
  };

  const logout = async () => {
    await api.post('/auth/logout');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = async (data) => {
    const res = await api.put('/auth/profile', data);
    dispatch({ type: 'SET_USER', payload: res.data.user });
    return res.data;
  };

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
