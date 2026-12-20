import { buildSearchUrl, parsePageLinks } from "./githubSearch";

describe("buildSearchUrl", () => {
  it("builds a minimal guest search URL", () => {
    expect(
      buildSearchUrl({
        input: "react",
        label: "",
        language: "",
        sortOption: "",
        clientID: undefined,
        clientSecret: undefined,
        guestAPIMode: true
      })
    ).toBe(
      "https://api.github.com/search/issues?q=react+state:open&per_page=25"
    );
  });

  it("includes label, language and sort parameters", () => {
    expect(
      buildSearchUrl({
        input: "bug",
        label: '"good+first+issue"',
        language: "JavaScript",
        sortOption: "&sort=created&order=desc",
        guestAPIMode: true
      })
    ).toBe(
      'https://api.github.com/search/issues?q=bug+state:open+label:"good+first+issue"+language:JavaScript&sort=created&order=desc&per_page=25'
    );
  });

  it("adds client credentials when guest mode is off", () => {
    expect(
      buildSearchUrl({
        input: "docs",
        label: "",
        language: "",
        sortOption: "",
        clientID: "id123",
        clientSecret: "client-secret-value",
        guestAPIMode: false
      })
    ).toBe(
      "https://api.github.com/search/issues?q=docs+state:open&client_id=id123&client_secret=client-secret-value&per_page=25"
    );
  });
});

describe("parsePageLinks", () => {
  const linkHeader =
    '<https://api.github.com/search/issues?q=react&page=2>; rel="next", ' +
    '<https://api.github.com/search/issues?q=react&page=34>; rel="last"';

  it("returns the page-link prefix and the last page number", () => {
    expect(parsePageLinks(linkHeader)).toEqual({
      pageLink: "https://api.github.com/search/issues?q=react&page=",
      lastPage: 34
    });
  });

  it("returns empty defaults when the header is missing", () => {
    expect(parsePageLinks(undefined)).toEqual({ pageLink: "", lastPage: 0 });
    expect(parsePageLinks("")).toEqual({ pageLink: "", lastPage: 0 });
  });
});
