window.env = (function () {
    const vars = {
      URL_WEBHOOK: "URL WEBHOOK n8n",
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