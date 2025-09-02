document.addEventListener('DOMContentLoaded', () => {
  const webhook_url = window.env.get("URL_WEBHOOK");

  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  /**
   * Appends a message to the chat box.
   * @param {string} text - The message text (can be plain text or HTML for bot).
   * @param {string} sender - The sender of the message ('user' or 'bot').
   * @returns {HTMLElement} The created message element.
   */
  const addMessage = (text, sender) => {
    const messageElement = document.createElement('div');
    // In your CSS, you can style .message, .user-message, and .bot-message
    messageElement.classList.add('message', `${sender}-message`);
    
    if (sender === 'bot') {
      messageElement.innerHTML = text; // Allows rendering formatted HTML for the bot
    } else {
      messageElement.textContent = text; // Ensures user input is always treated as plain text for security
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to the latest message
    return messageElement;
  };

  /**
   * Formats the AI response text, converting markdown-like syntax to HTML.
   * ***text*** -> bold
   * **text** -> italic
   * *text* -> underline
   * @param {string} text - The raw text from the AI.
   * @returns {string} The formatted HTML string.
   */
  const formatResponse = (text) => {
      // First, escape any potential HTML in the text to prevent XSS.
      const tempDiv = document.createElement('div');
      tempDiv.textContent = text;
      let safeText = tempDiv.innerHTML;

      // Process in order of symbol length to avoid conflicts.
      // 1. Bold: ***text*** -> <b>text</b>
      safeText = safeText.replace(/\*\*\*(.*?)\*\*\*/g, '<b>$1</b>');
      // 2. Italic: **text** -> <i>text</i>
      safeText = safeText.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
      // 3. Underline: *text* -> <u>text</u>
      safeText = safeText.replace(/\*(.*?)\*/g, '<b>$1</b>');

      return safeText;
  }

  chatForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) return;

    // 1. Add the user's message to the chat box (as plain text)
    addMessage(userMessage, 'user');
    userInput.value = ''; // Clear input field

    // 2. Show a temporary "Thinking..." bot message
    const thinkingMessage = addMessage('Thinking...', 'bot');
  
    try {
      // 3. Send the user's message to the backend API
      const response = await fetch(webhook_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: userMessage }],
        }),
      });

      if (!response.ok) {
        // Handle HTTP errors like 404 or 500
        throw new Error('Failed to get response from server.');
      }

      const data = await response.json();

      console.log(data)
      // 4. Replace "Thinking..." with the AI's reply or an error
      if (data && data.result) {
        const formattedText = formatResponse(data.result);
        thinkingMessage.innerHTML = formattedText; // Use innerHTML to render the formatted text
      } else {
        // Handle cases where the server responds successfully but with no 'result'
        thinkingMessage.textContent = 'Sorry, no response received.';
      }
    } catch (error) {
      // 5. If a network or server error occurs, show an error message
      console.error('Chat Error:', error);
      thinkingMessage.textContent = error.message || 'An unknown error occurred.';
    }
  });
});

