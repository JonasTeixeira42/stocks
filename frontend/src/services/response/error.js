const handleError = (status) => {
  switch (status) {
    case 404:
      return "Page not found, please check the URL";

    case 500:
      return "Internal Server Error, try again later";

    default:
      return "An error occurred, try again later";
  }
};

export { handleError };
