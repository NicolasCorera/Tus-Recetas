import { useState } from 'react';
import { createUser, endSession, loadSession, verifyUser } from '../../services/authStorage.js';
import { claimLegacyRecipes } from '../../services/recipeStorage.js';
import { AuthContext } from '../../utils/authContext.js';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(loadSession);

  async function register(data) {
    const newUser = await createUser(data);
    claimLegacyRecipes(newUser.id);
    setUser(newUser);
  }

  async function login(data) {
    setUser(await verifyUser(data));
  }

  function logout() {
    endSession();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>;
}
