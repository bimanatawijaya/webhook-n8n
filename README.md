# CHATBOT GEMINI AI x n8n Webhook

This is a simple chatbot project that uses **Gemini AI** for conversations and **n8n** as a backend to manage the webhook. This project is perfect for beginners who want to learn how to integrate AI with automation.

---

## 🚀 Setup

Before running the chatbot, make sure you have your n8n webhook URL ready.

1.  **Create an n8n Workflow**: In n8n, create a new workflow and add a **Webhook** node. Copy the unique URL provided by this node.

2.  **Configure the Project**: Open the `config.js` file in your text editor.

    ```javascript
    // config.js
    const vars = {
      URL_WEBHOOK: "YOUR_N8N_WEBHOOK_URL", // Replace with your n8n webhook URL
    };
    ```

    Replace `YOUR_N8N_WEBHOOK_URL` with the URL you copied in the previous step.

---

## 🏃 How to Run

Once the configuration is complete, running the chatbot is straightforward.

-   Simply open the `index.html` file in your web browser.

The chatbot will be immediately active and ready for use. You can start typing messages in the input field to begin a conversation.
