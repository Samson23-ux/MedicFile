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
