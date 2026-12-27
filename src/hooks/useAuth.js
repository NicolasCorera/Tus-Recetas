import { useContext } from 'react';
import { AuthContext } from '../utils/authContext.js';

export default function useAuth() {
  return useContext(AuthContext);
}
