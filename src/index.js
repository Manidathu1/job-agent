export default {
  async fetch() {
    return new Response("<h1>Job Match Agent</h1><p>Coming soon.</p>", {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};
