import { findDanloAnswer } from './answers.js';

export function installAskDanlo(contact) {
  const contactForm = contact.querySelector('.danlo-chat-form');
  contactForm.insertAdjacentHTML('beforebegin', `
    <div class="danlo-chat-modes" role="group" aria-label="Chat options">
      <button type="button" data-chat-mode="ask" aria-pressed="true">Ask Danlo</button>
      <button type="button" data-chat-mode="contact" aria-pressed="false">Contact Danlo</button>
    </div>
    <form class="danlo-chat-form danlo-ask-form" method="dialog">
      <label for="danlo-ask-question">What would you like to know?</label>
      <p id="danlo-ask-hint">Find answers from Danlo’s published listings and guides.</p>
      <textarea id="danlo-ask-question" name="question" rows="3" minlength="3" maxlength="320" aria-describedby="danlo-ask-hint" required autofocus></textarea>
      <div class="danlo-ask-examples" role="group" aria-label="Suggested questions">
        <button type="button">What’s new?</button>
        <button type="button">Book a site visit</button>
        <button type="button">Due diligence checklist</button>
      </div>
      <div class="danlo-chat-actions"><button type="submit">Ask a Question</button></div>
      <p class="danlo-chat-feedback" role="status" aria-live="polite" aria-atomic="true"></p>
      <section class="danlo-ask-result" aria-label="Ask Danlo answer" tabindex="-1" hidden>
        <p class="danlo-ask-answer"></p>
        <ul aria-label="Relevant pages"></ul>
      </section>
    </form>`);

  const modeButtons = [...contact.querySelectorAll('[data-chat-mode]')];
  const askForm = contact.querySelector('.danlo-ask-form');
  const question = askForm.elements.question;
  const status = askForm.querySelector('[role="status"]');
  const submit = askForm.querySelector('[type="submit"]');
  const result = askForm.querySelector('.danlo-ask-result');
  const answer = result.querySelector('.danlo-ask-answer');
  const sources = result.querySelector('ul');
  contactForm.hidden = true;
  for (const example of askForm.querySelectorAll('.danlo-ask-examples button')) {
    example.addEventListener('click', () => {
      if (submit.disabled) return;
      question.value = example.textContent;
      askForm.requestSubmit();
    });
  }

  for (const control of modeButtons) {
    control.addEventListener('click', () => {
      const ask = control.dataset.chatMode === 'ask';
      askForm.hidden = !ask;
      contactForm.hidden = ask;
      for (const button of modeButtons) {
        button.setAttribute('aria-pressed', String(button === control));
      }
      (ask ? question : contactForm.elements.name).focus();
    });
  }

  askForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || !askForm.reportValidity()) return;
    const text = question.value.trim();
    if (text.length < 3) {
      status.textContent = 'Enter a question to get started.';
      return;
    }

    submit.disabled = true;
    result.hidden = true;
    status.textContent = 'Checking Danlo’s website…';
    try {
      const data = await findDanloAnswer(text, location.pathname);
      answer.textContent = data.answer;
      sources.replaceChildren();
      const list = Array.isArray(data.sources) ? data.sources : [];
      for (const item of list.slice(0, 5)) {
        if (typeof item?.title !== 'string' || typeof item.url !== 'string') continue;
        if (!item.url.startsWith('/') || item.url.startsWith('//')) continue;
        const entry = document.createElement('li');
        const link = document.createElement('a');
        link.textContent = item.title;
        link.href = item.url;
        entry.append(link);
        sources.append(entry);
      }
      result.hidden = false;
      status.textContent = '';
      if (!askForm.hidden && contact.querySelector('dialog').open) result.focus();
    } catch {
      status.textContent = 'Ask Danlo is unavailable. You can still contact the team.';
    } finally {
      submit.disabled = false;
    }
  });
}
