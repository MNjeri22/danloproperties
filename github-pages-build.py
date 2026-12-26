from pathlib import Path
import shutil,re
from github_pages_routes import publish_routes
root=Path(__file__).resolve().parent
source=root/'website'/'public'
target=root/'docs'
ribbon_status_file = target / 'assets' / 'listing-statuses.json'
published_statuses = ribbon_status_file.read_bytes() if ribbon_status_file.is_file() else None
if target.exists():shutil.rmtree(target)
shutil.copytree(source,target)
if published_statuses is not None:
    ribbon_status_file.write_bytes(published_statuses)
old_origin='https://danlo-properties.nmhwc-7205.chatgpt.site'
new_origin='https://www.danlopropertiesltd.com'
CONTACT_SECTION = '<section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="wrap contact-grid"><div class="contact-copy"><div class="eyebrow">LET’S TALK LAND</div><h2 id="contact-title">Tell us what you have in mind.</h2><p>Have a property in mind, need a particular acreage, or want to see the land? Share your plans with Danlo and start the conversation.</p><div class="contact-methods"><div class="contact-method"><small>CALL DANLO</small><a href="tel:+254726892581">+254 726 892 581</a><a href="tel:+254707117466">+254 707 117 466</a></div><div class="contact-method"><small>EMAIL</small><a href="mailto:danlopropertiesltd@gmail.com">danlopropertiesltd@gmail.com</a></div><div class="contact-method"><small>BASED IN</small><span>Kitengela, Kajiado, Kenya</span></div></div></div><div class="inquiry-card"><h3 id="inquiry-heading">Your land inquiry</h3><p class="form-help">Fields marked * are required.</p><form id="land-inquiry"><div class="inquiry-fields"><div class="inquiry-field"><label for="inquiry-name">Full name *</label><input id="inquiry-name" name="name" autocomplete="name" maxlength="100" required></div><div class="inquiry-field"><label for="inquiry-email">Email address *</label><input id="inquiry-email" name="email" type="email" autocomplete="email" maxlength="180" required></div><div class="inquiry-field"><label for="inquiry-phone">Phone <span>(optional)</span></label><input id="inquiry-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div><div class="inquiry-field"><label for="inquiry-type">How can we help? *</label><select id="inquiry-type" name="type" required><option value="requirements">Land requirements</option><option value="property">Property inquiry</option><option value="visit">Arrange a site visit</option><option value="contact">General inquiry</option></select></div><div class="inquiry-field full"><label for="inquiry-property">Property <span>(optional)</span></label><select id="inquiry-property" name="property"><option value="">No specific property yet</option></select></div><div class="inquiry-field visit-field" hidden><label for="visit-date">Preferred visit date *</label><input id="visit-date" name="visitDate" type="date" disabled></div><div class="inquiry-field visit-field" hidden><label for="visit-time">Preferred time *</label><select id="visit-time" name="visitTime" disabled><option value="">Select a time</option><option>Morning (9 am–12 pm)</option><option>Afternoon (12 pm–4 pm)</option><option>Flexible</option></select></div><p class="form-help visit-field" style="grid-column:1/-1;margin:0" hidden>Times are in Kenya time. Danlo will confirm availability and the meeting point with you.</p><div class="inquiry-field full"><label for="inquiry-message">Tell us about your plans *</label><textarea id="inquiry-message" name="message" maxlength="2500" placeholder="Preferred location, acreage, intended use, and budget. Tell us any access needs or questions about the land." required></textarea></div></div><button class="btn inquiry-submit" type="submit">Prepare Email Inquiry<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg></button></form><div class="inquiry-review" id="inquiry-review" hidden><h4>Review your inquiry.</h4><p>Open your email app to send this to Danlo, or copy the inquiry into an email to danlopropertiesltd@gmail.com.</p><div class="inquiry-preview" id="inquiry-preview"></div><div class="inquiry-review-actions"><a class="btn" id="inquiry-email-link" href="mailto:danlopropertiesltd@gmail.com">Open Email App</a><button class="btn secondary inquiry-copy-button" type="button" id="copy-inquiry">Copy Inquiry</button></div><p class="inquiry-feedback" id="inquiry-feedback" role="status" aria-live="polite"></p></div></div></div></section>'
INVESTMENT_FIELDS = '''<fieldset class="investment-fields" id="investment-fields" hidden disabled>
<legend>Investment details</legend>
<div class="inquiry-fields">
  <div class="inquiry-field"><label for="investor-profile">Investor profile</label><select id="investor-profile" name="investor"><option value="">Select an option</option><option value="international">International or diaspora investor</option><option value="institutional">SACCO or institution</option><option value="local">Local investor or developer</option></select></div>
  <div class="inquiry-field"><label for="investor-organization">Organisation</label><input id="investor-organization" name="organization" autocomplete="organization" maxlength="100"></div>
  <div class="inquiry-field"><label for="investor-country">Country of residence</label><input id="investor-country" name="country" maxlength="70"></div>
  <div class="inquiry-field"><label for="investor-location">Preferred area</label><input id="investor-location" name="preferredLocation" maxlength="100"></div>
  <div class="inquiry-field"><label for="investor-acreage">Target acreage or plot size</label><input id="investor-acreage" name="acreage" maxlength="70"></div>
  <div class="inquiry-field"><label for="investor-budget">Budget and currency</label><input id="investor-budget" name="budget" maxlength="70"></div>
  <div class="inquiry-field"><label for="investor-transaction">Transaction preference</label><select id="investor-transaction" name="transaction"><option value="">Select an option</option><option>Outright purchase</option><option>Bulk or phased acquisition</option><option>Joint venture</option><option>Open to discussion</option></select></div>
  <div class="inquiry-field"><label for="investor-timeline">Acquisition timeline</label><input id="investor-timeline" name="timeline" maxlength="70"></div>
</div>
</fieldset>'''
INQUIRY_JS = r'''(() => {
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
'''
CONTACT_SECTION = CONTACT_SECTION.replace(
    '<option value="contact">General inquiry</option>',
    '<option value="investment">Investment enquiry</option><option value="contact">General enquiry</option>'
).replace(
    '<div class="inquiry-field full"><label for="inquiry-message">',
    INVESTMENT_FIELDS + '<div class="inquiry-field full"><label for="inquiry-message">'
)
index=target/'index.html'
s=index.read_text();a=s.index('<section class="contact-section"');b=s.index('</section>',a)+len('</section>');s=s[:a]+CONTACT_SECTION+s[b:];index.write_text(s)
(target/'assets'/'inquiry.js').write_text(INQUIRY_JS)
(target/'assets'/'enquiries-admin.js').unlink(missing_ok=True)
for p in target.rglob('*'):
 if p.is_file() and p.suffix in ['.html','.js','.xml','.txt','.css']:
  p.write_text(p.read_text().replace(old_origin,new_origin))
(target/'CNAME').write_text('www.danlopropertiesltd.com\n')
(target/'.nojekyll').write_text('')
assert '/api/enquiries' not in (target/'assets'/'inquiry.js').read_text()
for p in target.glob('*.html'):
 assert old_origin not in p.read_text()
page_count = len(list(source.glob('*.html')))
assert len(list(target.glob('*.html'))) == page_count
clean_routes = publish_routes(target, new_origin)
print(f'Prepared {page_count} static pages and {clean_routes} clean URLs for GitHub Pages.')
