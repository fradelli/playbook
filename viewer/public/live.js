// The one connection to the server for live changes. It is a module of its own, outside the bundle and
// loaded before it, so that a page whose bundle has an error still reloads when the error is fixed.
// The bundle reads the same connection from window.roadmapEvents.
const events = new EventSource("events");
window.roadmapEvents = events;

let server = null;
// The server names itself on every connection. Another name means it restarted.
events.addEventListener("hello", (event) => {
  if (server !== null && server !== event.data) window.location.reload();
  server = event.data;
});
events.addEventListener("reload", () => window.location.reload());
