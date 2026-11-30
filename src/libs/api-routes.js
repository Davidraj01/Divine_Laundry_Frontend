const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const SERVER_API = API_BASE_URL.replace(/\/$/, "");

export const SUB_API = {
  CHAT: "/chat",
  ORDERS: "/orders",
  CONTACT: "/contact",
  AUTH: {
    SIGN_UP: "/user/signup",
    SIGN_IN: "/user/signin",
    GET_CURRENT_USER: "/user/me",
  },
};

async function request(path, options = {}) {
  const response = await fetch(`${SERVER_API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "Something went wrong. Please try again.");
  }

  return payload;
}

export const api = {
  chat: (message, history = []) =>
    request(SUB_API.CHAT, {
      method: "POST",
      body: JSON.stringify({ message, history }),
    }),
  createOrder: (order) =>
    request(SUB_API.ORDERS, {
      method: "POST",
      body: JSON.stringify(order),
    }),
  submitContact: (submission) =>
    request(SUB_API.CONTACT, {
      method: "POST",
      body: JSON.stringify(submission),
    }),
};
