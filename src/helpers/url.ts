export const isUrlExternal = (urlPath?: string) => {
  if (!urlPath) {
    return null;
  }

  const { hostname, origin } = window.location;

  // If urlPath starts with the same hostname.
  // E.g. "fdir-aquareg-local"
  if (urlPath.indexOf(hostname) === 0) {
    return false;
  }

  // If urlPath does not start with "http"
  if (urlPath.indexOf("http") === -1) {
    return false;
  }

  const url = new URL(urlPath);

  return url.origin !== origin;
};
