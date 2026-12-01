export const errPayload = (code, msg) => {
  return {
    status: "error",
    code: code,
    message: msg,
  };
};

export const resPayload = (data, msg) => {
  return {
    status: "success",
    message: msg,
    data: data,
  };
};

export const parseSortField = (field) => {
  const sort = field.split("-");
  return sort.length > 1 ? field[sort[1]].desc() : field[sort[0]].asc();
};
