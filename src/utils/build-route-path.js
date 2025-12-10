export function buildRoutePath(path) {
  const paramPattern = /:([a-zA-Z]+)/g;

  const pathWithParams = path.replaceAll(
    paramPattern,
    "(?<$1>[a-z0-9-_]+)"
  );

  const regex = new RegExp(`^${pathWithParams}(?<query>\\?(.*))?$`);

  return regex;
}
