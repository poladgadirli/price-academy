export const getValidPage = (value, totalPages) => {
  if (!/^\d+$/.test(value)) return 1;

  const page = Number(value);
  return page >= 1 && page <= totalPages ? page : 1;
};
