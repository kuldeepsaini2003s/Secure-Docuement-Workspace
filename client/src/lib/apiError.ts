const getErrorMessage = (error: unknown, fallback = "Something went wrong") => {
  const response = (error as { response?: { data?: { message?: string } } })?.response;
  return response?.data?.message || fallback;
};

export { getErrorMessage };
