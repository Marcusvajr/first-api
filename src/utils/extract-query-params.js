export function extractQueryParams(query) {
  if (!query) {
    return {};
  }

  return query
    .substring(1)
    .split("&")
    .reduce((params, segment) => {
      const [key, value] = segment.split("=");
      if (key) {
        params[key] = value ?? "";
      }
      return params;
    }, {});
}
