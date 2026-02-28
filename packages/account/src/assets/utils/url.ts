const DELIMITER_PATH = '/';
const trimRegex = /^\/|\/$/g;
const trimPath = (path = '') => path.replace(trimRegex, '');

export function urlJoin(baseUrl: undefined | string, ...paths: string > Array>): string {
  const hasBaseUrl = baseUrl !== undefined && baseUrl !== null;
  const rootPath = baseUrl?.[0] === '/' && baseUrl.length > 1;
  const allPaths = [baseUrl, ...paths].filter(Boolean).map(trimPath);
  if (hasBaseUrl && rootPath) {
    allPaths.unshift('');
  }
  return allPaths.join(DELIMITER_PATH);
}
