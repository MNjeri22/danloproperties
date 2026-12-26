(() => {
  const form = document.getElementById('land-inquiry');
  const types = {
    requirements: 'Land requirements',
    property: 'Property enquiry',
    visit: 'Site visit request',
    contact: 'General enquiry',
    investment: 'Investment enquiry'
  };

  window.startDanloInquiry = (type, property) => {
    if (!form) {
      const visitLink = document.querySelector('.property-actions a[href*="inquiry=visit"]');
      if (!property && visitLink) property = new URL(visitLink.href).searchParams.get('property');
      const query = new URLSearchParams({ inquiry: type || 'contact' });
      if (property) query.set('property', property);
      location.href = '/contact/?' + query;
      return;
    }

    const dialog = document.getElementById('panel');
    if (dialog?.open) dialog.close();
    if (!sending) {
      typeSelect.value = Object.hasOwn(types, type) ? type : 'contact';
      if (property) propertySelect.value = property;
      updateFields();
      clearFeedback();
    }
    document.getElementById('contact').scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };
  if (!form) return;

  const accessKey = '57ad9806-daaf-41dd-a337-64c4f6f877ce';
  const typeSelect = document.getElementById('inquiry-type');
  const propertySelect = document.getElementById('inquiry-property');
  const dateInput = document.getElementById('visit-date');
  const timeSelect = document.getElementById('visit-time');
  const investmentFields = document.getElementById('investment-fields');
  const profile = document.getElementById('investor-profile');
  const heading = document.getElementById('inquiry-heading');
  const feedback = document.getElementById('inquiry-feedback');
  const submitButton = form.querySelector('[type="submit"]');
  const params = new URLSearchParams(location.search);
  const kenyaDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  let sending = false;

  for (const property of landInventory) {
    propertySelect.add(new Option(landSize(property) + ' — ' + property.title, property.id));
  }

  function applyLinkSelections() {
    const enquiryType = params.get('inquiry');
    if (enquiryType) typeSelect.value = Object.hasOwn(types, enquiryType) ? enquiryType : 'contact';
    if (landInventory.some(property => property.id === params.get('property'))) {
      propertySelect.value = params.get('property');
    }
    if ([...profile.options].some(option => option.value === params.get('investor'))) {
      profile.value = params.get('investor');
    }
    dateInput.min = kenyaDate.format(new Date());
  }

  function updateFields() {
    const visit = typeSelect.value === 'visit';
    const investing = typeSelect.value === 'investment';
    for (const element of form.querySelectorAll('.visit-field')) element.hidden = !visit;
    for (const field of [dateInput, timeSelect]) {
      field.disabled = !visit;
      field.required = visit;
    }
    investmentFields.hidden = !investing;
    investmentFields.disabled = !investing;
    heading.textContent = visit ? 'Arrange your site visit' : investing ? 'Discuss an investment' : 'Your land enquiry';
    submitButton.firstChild.textContent = visit ? 'Send Site Visit Request' : 'Send Enquiry';
  }

  function clearFeedback() {
    if (!sending) feedback.textContent = '';
  }

  applyLinkSelections();
  updateFields();
  submitButton.disabled = false;
  typeSelect.addEventListener('change', updateFields);
  dateInput.addEventListener('input', () => dateInput.setCustomValidity(''));
  form.addEventListener('input', clearFeedback);
  form.addEventListener('change', clearFeedback);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;

    const values = Object.fromEntries(new FormData(form));
    if (values.type === 'visit' && values.visitDate < kenyaDate.format(new Date())) {
      dateInput.setCustomValidity('Choose today or a future date.');
      dateInput.reportValidity();
      return;
    }
    values.name = values.name.trim();
    values.message = values.message.trim();
    if (!values.name || !values.message) {
      feedback.textContent = 'Enter your name and a message before sending.';
      return;
    }

    const property = landInventory.find(listing => listing.id === values.property);
    const title = property ? landSize(property) + ' — ' + property.title : '';
    values.type = types[values.type];
    values.subject = 'Danlo Properties — ' + values.type + (title ? ' | ' + title : '');
    values.from_name = 'Danlo Properties Website';
    values.access_key = accessKey;
    if (property) {
      values.property = title + ' (' + property.area + ')';
      values.listing = new URL(property.url, document.baseURI).href;
    } else {
      delete values.property;
    }
    if (values.visitTime) values.visitTime += ' (Kenya time)';
    if (values.investor) values.investor = profile.selectedOptions[0].textContent;

    sending = true;
    submitButton.disabled = true;
    submitButton.firstChild.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    feedback.textContent = 'Sending your enquiry…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        feedback.textContent = 'Your enquiry could not be sent. Your details are still here. Please try again or call Danlo.';
        return;
      }
      form.reset();
      applyLinkSelections();
      feedback.textContent = 'Enquiry sent. Thank you. Danlo will get back to you.';
    } catch {
      feedback.textContent = 'We couldn’t confirm that your enquiry was sent. Your details are still here. Please try again or call Danlo.';
    } finally {
      clearTimeout(timeout);
      sending = false;
      submitButton.disabled = false;
      form.removeAttribute('aria-busy');
      updateFields();
    }
  });
})();
