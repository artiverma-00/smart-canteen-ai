export function successResponse(data = {}, message = "Success") {
  return {
    success: true,
    message,
    data
  };
}

export function errorResponse(message = "Request failed", error = null) {
  return {
    success: false,
    message,
    error: error || undefined
  };
}
