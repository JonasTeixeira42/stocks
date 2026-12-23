const get = (url, options) => {
  return fetch(url, { method: "GET", ...options });
};

export { get };
