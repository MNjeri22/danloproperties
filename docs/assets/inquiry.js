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
      location.href = 'index.html?' + query + '#contact';
      return;
    }

    const dialog = document.getElementById('panel');
    if (dialog?.open) dialog.close();
    typeSelect.value = Object.hasOwn(types, type) ? type : 'contact';
    if (property) propertySelect.value = property;
    updateFields();
    clearPreview();
    document.getElementById('contact').scrollIntoView({ behavior: scrollBehavior() });
  };
  if (!form) return;

  const typeSelect = document.getElementById('inquiry-type');
  const propertySelect = document.getElementById('inquiry-property');
  const dateInput = document.getElementById('visit-date');
  const timeSelect = document.getElementById('visit-time');
  const investmentFields = document.getElementById('investment-fields');
  const review = document.getElementById('inquiry-review');
  const feedback = document.getElementById('inquiry-feedback');
  const submitButton = form.querySelector('[type="submit"]');
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());

  for (const property of landInventory) {
    propertySelect.add(new Option(landSize(property) + ' — ' + property.title, property.id));
  }

  const params = new URLSearchParams(location.search);
  const inquiry = params.get('inquiry');
  if (inquiry) typeSelect.value = Object.hasOwn(types, inquiry) ? inquiry : 'contact';
  if (landInventory.some(property => property.id === params.get('property'))) {
    propertySelect.value = params.get('property');
  }
  const profile = document.getElementById('investor-profile');
  if ([...profile.options].some(option => option.value === params.get('investor'))) {
    profile.value = params.get('investor');
  }
  dateInput.min = today;

  function scrollBehavior() {
    return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  function updateFields() {
    const visit = typeSelect.value === 'visit';
    const investing = typeSelect.value === 'investment';
    for (const element of document.querySelectorAll('.visit-field')) element.hidden = !visit;
    for (const field of [dateInput, timeSelect]) {
      field.disabled = !visit;
      field.required = visit;
    }
    investmentFields.hidden = !investing;
    investmentFields.disabled = !investing;
    document.getElementById('inquiry-heading').textContent = visit
      ? 'Arrange your site visit'
      : investing ? 'Discuss an investment' : 'Your land enquiry';
    submitButton.firstChild.textContent = visit ? 'Prepare Site Visit Request' : 'Prepare Email Enquiry';
  }

  function clearPreview() {
    review.hidden = true;
    feedback.textContent = '';
  }

  updateFields();
  let prepared = '';
  typeSelect.addEventListener('change', updateFields);
  dateInput.addEventListener('input', () => dateInput.setCustomValidity(''));
  form.addEventListener('input', clearPreview);
  form.addEventListener('change', clearPreview);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const type = values.get('type');
    if (type === 'visit' && values.get('visitDate') < today) {
      dateInput.setCustomValidity('Choose today or a future date.');
      dateInput.reportValidity();
      return;
    }

    const property = landInventory.find(listing => listing.id === values.get('property'));
    const title = property ? landSize(property) + ' — ' + property.title : '';
    const subject = 'Danlo Properties — ' + types[type] + (title ? ' | ' + title : '');
    const lines = ['Hello Danlo Properties,', '', types[type]];
    if (property) {
      lines.push('Property: ' + title + ' (' + property.area + ')', 'Listing: ' + new URL(property.url, location.href).href);
    }
    if (type === 'visit') {
      lines.push('Preferred date: ' + values.get('visitDate'), 'Preferred time: ' + values.get('visitTime') + ' (Kenya time)', 'Please confirm availability and the meeting point.');
    }
    if (type === 'investment') {
      const investmentDetails = {
        organization: 'Organisation',
        country: 'Country of residence',
        preferredLocation: 'Preferred area',
        acreage: 'Target acreage or plot size',
        budget: 'Budget and currency',
        transaction: 'Transaction preference',
        timeline: 'Acquisition timeline'
      };
      if (profile.value) lines.push('Investor profile: ' + profile.selectedOptions[0].textContent);
      for (const [field, label] of Object.entries(investmentDetails)) {
        const value = String(values.get(field) || '').trim();
        if (value) lines.push(label + ': ' + value);
      }
    }

    lines.push('', String(values.get('message')).trim(), '', 'Name: ' + String(values.get('name')).trim(), 'Email: ' + String(values.get('email')).trim());
    if (values.get('phone')) lines.push('Phone: ' + String(values.get('phone')).trim());
    const body = lines.join('\n');
    prepared = 'To: danlopropertiesltd@gmail.com\nSubject: ' + subject + '\n\n' + body;
    document.getElementById('inquiry-preview').textContent = prepared;
    document.getElementById('inquiry-email-link').href =
      'mailto:danlopropertiesltd@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    review.hidden = false;
    feedback.textContent = 'Your email is ready to review. Open your email app to send it.';
    review.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
  });

  document.getElementById('copy-inquiry').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prepared);
      feedback.textContent = 'Enquiry copied. Paste it into an email to Danlo.';
    } catch {
      feedback.textContent = 'Select and copy the enquiry text above.';
    }
  });
})();
