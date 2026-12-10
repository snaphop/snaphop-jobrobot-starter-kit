// The home page's roles, read from the site's own data. Without JavaScript, or before the data arrives, the page
// keeps its links to the listing, which works without any of this.
(function () {
  "use strict";

  var LATEST = 6;
  var TEAMS = 6;

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function place(job) {
    var places = (job.locations || []).map(function (location) {
      return [location.city, location.region].filter(Boolean).join(", ");
    }).filter(Boolean);
    if (places.length === 0) return "";
    return places.length > 2 ? places[0] + " and " + (places.length - 1) + " more" : places.join(" · ");
  }

  function roleCard(job) {
    var item = element("li", "role-card");
    var title = element("h3", "role-card__title");
    var link = element("a", null, job.title);
    link.href = job.url;
    title.append(link);
    item.append(title);
    var facts = [place(job), job.classifications && job.classifications.type, job.classifications && job.classifications.categories]
      .filter(Boolean);
    if (facts.length > 0) item.append(element("p", "role-card__facts", facts.join(" · ")));
    return item;
  }

  function teamLink(team) {
    var item = element("li", "team-card");
    var link = element("a", null, team.value);
    link.href = team.url;
    item.append(link);
    item.append(element("span", "team-card__count", team.openRoles === 1 ? "1 open role" : team.openRoles + " open roles"));
    return item;
  }

  function show(data) {
    var jobs = data.jobs || [];
    // A site with no open role says nothing about a count: "0 open roles" is not worth a badge.
    if (jobs.length > 0) {
      document.querySelectorAll("[data-open-roles]").forEach(function (node) {
        node.textContent = jobs.length === 1 ? "1 open role" : jobs.length + " open roles";
        node.hidden = false;
      });
    }
    var latest = document.querySelector("[data-latest-roles]");
    if (latest && jobs.length > 0) {
      var newest = jobs.slice().sort(function (one, other) {
        return String(other.publishedAt || "").localeCompare(String(one.publishedAt || ""));
      }).slice(0, LATEST);
      latest.replaceChildren.apply(latest, newest.map(roleCard));
      document.querySelectorAll("[data-latest-section]").forEach(function (node) { node.hidden = false; });
    }
    var teams = document.querySelector("[data-teams]");
    var categories = ((data.facets || {}).categories || []).slice().sort(function (one, other) {
      return other.openRoles - one.openRoles;
    }).slice(0, TEAMS);
    if (teams && categories.length > 1) {
      teams.replaceChildren.apply(teams, categories.map(teamLink));
      document.querySelectorAll("[data-teams-section]").forEach(function (node) { node.hidden = false; });
    }
  }

  fetch(new URL("jobs/full.json", document.baseURI), {credentials: "omit"})
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(function (data) { if (data) show(data); })
    .catch(function () { /* The links to the listing are already on the page. */ });
})();
