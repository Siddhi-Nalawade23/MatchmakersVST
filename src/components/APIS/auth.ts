// src/services/authService.ts (or wherever your api file is)

export const login = async (email: string, password: string) => {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Login failed");
  }

  return response.json();
};