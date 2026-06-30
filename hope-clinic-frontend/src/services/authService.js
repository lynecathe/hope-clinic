import { defaultUsers } from "../data/initialData";
import {
  getStorage,
  setStorage,
  STORAGE_KEYS,
} from "../utils/storage";

export function initializeUsers() {
  const users = getStorage(STORAGE_KEYS.USERS);

  if (!users) {
    setStorage(STORAGE_KEYS.USERS, defaultUsers);
  }
}

export function login(email, password) {
  const users = getStorage(STORAGE_KEYS.USERS, []);

  return users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );
}

export function register(user) {
  const users = getStorage(STORAGE_KEYS.USERS, []);

  const alreadyExists = users.find(
    (u) => u.email === user.email
  );

  if (alreadyExists) {
    return {
      success: false,
      message: "Cet email existe déjà.",
    };
  }

  const newUser = {
    ...user,
    id: Date.now(),
  };

  users.push(newUser);

  setStorage(STORAGE_KEYS.USERS, users);

  return {
    success: true,
    user: newUser,
  };
}