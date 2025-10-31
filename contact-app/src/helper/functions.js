const findeData = (data) => {
  return data.find((item) => item.remove === true);
};

const findName = (data, id) => {
  const contactName = data.find((item) => item.id === id);
  if (!contactName) {
    return false;
  } else {
    return contactName.name;
  }
};

export { findeData, findName };
