const form = document.getElementById('chat-form');
const messageInput = document.getElementById('message');
const responseBox = document.getElementById('response');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();
  if (!message) {
    responseBox.textContent = 'Введите запрос.';
    return;
  }

  submitBtn.disabled = true;
  responseBox.textContent = 'Загрузка...';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Ошибка запроса');
    }

    responseBox.textContent = data.reply;
  } catch (error) {
    responseBox.textContent = `Ошибка: ${error.message}`;
  } finally {
    submitBtn.disabled = false;
  }
});
