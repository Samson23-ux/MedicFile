export const errPayload = (code, msg, details = {}) => {
  return {
    status: "error",
    code: code,
    message: msg,
    details: details,
  };
};

export const resPayload = (data, msg) => {
  return {
    status: "success",
    message: msg,
    data: data,
  };
};

export const parseSortField = (obj, field) => {
  const sort = field.split("-");
  return sort.length > 1 ? obj[sort[1]].desc() : obj[sort[0]].asc();
};
