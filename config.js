window.env = (function () {
    const vars = {
      URL_WEBHOOK: "https://golearnn8n.app.n8n.cloud/webhook/n8n_chatbot",
    };
  
    return {
      get: function (key) {
        return vars[key];
      },
      getAll: function () {
        return vars;
      }
    };
  })();