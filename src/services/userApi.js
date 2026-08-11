const BASE_URL = "https://jsonplaceholder.typicode.com/users";

const STORAGE_KEY = "user-management-users";

// Get users
export const getUsers = async () => {
  const storedUsers = localStorage.getItem(STORAGE_KEY);

  // If we already have users saved locally, use them
  if (storedUsers) {
    return JSON.parse(storedUsers);
  }

  // Otherwise fetch from API
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data = await response.json();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  return data;
};

// Get single user
export const getUserById = async (id) => {
  const users = await getUsers();

  const user = users.find((user) => user.id === Number(id));

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

// Create user
export const createUser = async (userData) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  const newUser = await response.json();

  const users = await getUsers();

  // Give locally created user a unique ID
  const userWithId = {
    ...newUser,
    id: Date.now(),
  };

  const updatedUsers = [...users, userWithId];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));

  return userWithId;
};

// Update user
export const updateUser = async (id, userData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  const updatedUser = await response.json();

  const users = await getUsers();

  const updatedUsers = users.map((user) =>
    user.id === Number(id)
      ? {
          ...user,
          ...updatedUser,
          ...userData,
          id: Number(id),
        }
      : user
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));

  return updatedUsers.find((user) => user.id === Number(id));
};

// Delete user
export const deleteUser = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }

  const users = await getUsers();

  const updatedUsers = users.filter(
    (user) => user.id !== Number(id)
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));

  return true;
};