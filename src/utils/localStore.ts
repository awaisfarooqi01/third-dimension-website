const setItemInLocalStore = (name: string, value: unknown) => {
  localStorage.setItem(name, JSON.stringify(value));
};
const getItemFromLocalStore = (name: string) => {
  const value = localStorage.getItem(name);
  if (value) {
    return JSON.parse(value);
  }
  return null;
};
const removeItemFromLocalStore = (name: string) => {
  localStorage.removeItem(name);
};

export { setItemInLocalStore, getItemFromLocalStore, removeItemFromLocalStore };
