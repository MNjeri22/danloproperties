import { sendDanloEmail } from './email.js';
import { installAskDanlo } from './ask.js';

const contact = document.createElement('div');
contact.className = 'danlo-chat';
contact.innerHTML = `
  <button class="danlo-chat-launcher" type="button" aria-controls="danlo-chat-dialog" aria-haspopup="dialog" aria-expanded="false">
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H9l-5 2v-5.5A7.5 7.5 0 0 1 11.5 4h1a7.5 7.5 0 0 1 7.5 7.5Z"/><path d="M8.5 10h7m-7 3h5"/></svg>
    Chat with Danlo
  </button>
  <dialog id="danlo-chat-dialog" class="danlo-chat-dialog" aria-labelledby="danlo-chat-title">
    <div class="danlo-chat-header">
      <h2 id="danlo-chat-title">Chat with Danlo</h2>
      <button class="danlo-chat-close" type="button" aria-label="Close chat">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <form class="danlo-chat-form" method="dialog">
      <label for="danlo-chat-name">Name</label>
      <input id="danlo-chat-name" name="name" autocomplete="name" maxlength="100" required>
      <fieldset>
        <legend>How can we reach you?</legend>
        <p id="danlo-chat-hint">Enter an email address or phone number.</p>
        <label for="danlo-chat-email">Email address</label>
        <input id="danlo-chat-email" name="email" type="email" autocomplete="email" maxlength="180" aria-describedby="danlo-chat-hint">
        <label for="danlo-chat-phone">Phone number</label>
        <input id="danlo-chat-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" aria-describedby="danlo-chat-hint">
      </fieldset>
      <label for="danlo-chat-message">Message</label>
      <textarea id="danlo-chat-message" name="message" rows="3" maxlength="1000" required></textarea>
      <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" hidden>
      <div class="danlo-chat-actions">
        <button type="submit" value="email">Send by Email</button>
        <button type="submit" value="whatsapp">Open WhatsApp</button>
      </div>
      <p class="danlo-chat-feedback" role="status" aria-live="polite" aria-atomic="true"></p>
    </form>
  </dialog>`;

const launcher = contact.querySelector('.danlo-chat-launcher');
const dialog = contact.querySelector('dialog');
const form = contact.querySelector('form');
const buttons = [...contact.querySelectorAll('[type="submit"]')];
const feedback = contact.querySelector('.danlo-chat-feedback');
const page = location.origin + location.pathname;
let sending = false;

launcher.addEventListener('click', () => {
  dialog.showModal();
  launcher.setAttribute('aria-expanded', 'true');
});
contact.querySelector('.danlo-chat-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  launcher.setAttribute('aria-expanded', 'false');
  launcher.focus();
});
form.addEventListener('input', () => {
  if (!sending) feedback.textContent = '';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending || !form.reportValidity()) return;
  const fields = Object.fromEntries(new FormData(form));
  const name = fields.name.trim();
  const email = fields.email.trim();
  const phone = fields.phone.trim();
  const message = fields.message.trim();
  if (!name || !message) {
    feedback.textContent = 'Enter your name and a message.';
    return;
  }
  if (!email && !phone) {
    feedback.textContent = 'Enter an email address or phone number so Danlo can reply.';
    form.elements.email.focus();
    return;
  }
  if (phone && (!/^[+\d][\d\s().-]*$/.test(phone) || phone.replace(/\D/g, '').length < 7)) {
    feedback.textContent = 'Enter a valid phone number.';
    form.elements.phone.focus();
    return;
  }

  if (event.submitter?.value === 'whatsapp') {
    const text = ['Hello Danlo Properties,', '', 'Name: ' + name];
    if (email) text.push('Email: ' + email);
    if (phone) text.push('Phone: ' + phone);
    text.push('', message, '', 'Page: ' + page);
    const link = new URL('https://wa.me/254726892581');
    link.searchParams.set('text', text.join('\n'));
    window.open(link.href, '_blank', 'noopener,noreferrer');
    feedback.textContent = 'Your message is ready to send in WhatsApp.';
    return;
  }

  const enquiry = { name, message, page, subject: 'Danlo Properties — Website chat enquiry' };
  if (email) enquiry.email = email;
  if (phone) enquiry.phone = phone;
  if (fields.botcheck) enquiry.botcheck = fields.botcheck;
  sending = true;
  for (const button of buttons) button.disabled = true;
  feedback.textContent = 'Sending your message…';
  try {
    if (!await sendDanloEmail(enquiry)) {
      feedback.textContent = 'Your message could not be sent. Please try again or open WhatsApp.';
      return;
    }
    form.reset();
    feedback.textContent = 'Message sent. Danlo will get back to you.';
  } catch {
    feedback.textContent = 'We couldn’t confirm delivery. Your message is still here.';
  } finally {
    sending = false;
    for (const button of buttons) button.disabled = false;
  }
});

installAskDanlo(contact);
document.body.append(contact);
