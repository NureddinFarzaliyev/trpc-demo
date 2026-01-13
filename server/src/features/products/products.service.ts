export const getAllProducts = () => {
  return [
    {
      id: 1,
      name: "Product A",
      price: 29.99,
    },
    {
      id: 2,
      name: "Product B",
      price: 49.99,
    },
  ];
};

export const createProduct = (name: string) => {
  return `Created Product: ${name}`;
};
