const sum = (value) => {
  if (!Array.isArray(value)) {
    return;
  }

  return value.reduce((acc, stock) => acc + stock.quantity * stock.price, 0);
};

export { sum };
