// The one connection to the server for live changes. It is a module of its own, loaded before app.js, so
// that a page whose app.js has an error still reloads when the error is fixed.
export const events = new EventSource("events");

let server = null;
// The server names itself on every connection. Another name means it restarted.
events.addEventListener("hello", (event) => {
  if (server !== null && server !== event.data) window.location.reload();
  server = event.data;
});
events.addEventListener("reload", () => window.location.reload());
