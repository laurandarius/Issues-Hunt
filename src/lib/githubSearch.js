const SEARCH_API_URL = "https://api.github.com/search/issues";

// Build the GitHub Search API URL for the issues search.
export function buildSearchUrl({
  input,
  label,
  language,
  sortOption,
  clientID,
  clientSecret,
  guestAPIMode
}) {
  // return empty string for parameter if no label, language, or sortOption is selected
  // empty parameters dont work well in query string
  const labelParameter = label === "" ? "" : `+label:${label}`;
  const languageParameter =
    language === "" ? "" : `+language:${language}`;
  // parameters are already set in DropdownSort.js
  const sortParameter = sortOption === "" ? "" : sortOption;
  const clientAPIKeys = guestAPIMode
    ? ""
    : `&client_id=${clientID}&client_secret=${clientSecret}`;

  return `${SEARCH_API_URL}?q=${input}+state:open${labelParameter}${languageParameter}${clientAPIKeys}${sortParameter}&per_page=25`;
}

// Parse the GitHub Link header into the page-link prefix and the last page number.
export function parsePageLinks(linkHeader) {
  if (!linkHeader) {
    return { pageLink: "", lastPage: 0 };
  }

  const headers = linkHeader.split(";");
  if (headers.length < 2) {
    return { pageLink: "", lastPage: 0 };
  }

  // headers[0] is the "next" link wrapped in angle brackets; strip them and the
  // trailing page digit so callers can append a page number to the prefix.
  const pageLink = headers[0].slice(1, headers[0].length - 2);

  const lastPageParts = headers[1].split("=");
  const lastPart = lastPageParts[lastPageParts.length - 1];
  const lastPage = parseInt(lastPart.slice(0, lastPart.length - 1), 10);

  return { pageLink, lastPage: isNaN(lastPage) ? 0 : lastPage };
}
