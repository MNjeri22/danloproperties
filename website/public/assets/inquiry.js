(()=>{
const form=document.getElementById('land-inquiry');
window.startDanloInquiry=(type,property)=>{if(!form){const visitLink=document.querySelector('.property-actions a[href*="inquiry=visit"]');if(!property&&visitLink)property=new URL(visitLink.href).searchParams.get('property');location.href='index.html?inquiry='+encodeURIComponent(type||'contact')+(property?'&property='+encodeURIComponent(property):'')+'#contact';return;}const dialog=document.getElementById('panel');if(dialog?.open)dialog.close();if(form.hidden)resetForm();document.getElementById('inquiry-type').value=['requirements','property','visit','contact'].includes(type)?type:'contact';if(property)document.getElementById('inquiry-property').value=property;syncVisitFields();document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
if(!form)return;
const propertySelect=document.getElementById('inquiry-property'),typeSelect=document.getElementById('inquiry-type'),dateInput=document.getElementById('visit-date'),timeSelect=document.getElementById('visit-time'),submit=form.querySelector('[type="submit"]'),review=document.getElementById('inquiry-review'),feedback=document.getElementById('inquiry-feedback');
landInventory.forEach(p=>{const option=document.createElement('option');option.value=p.id;option.textContent=landSize(p)+' — '+p.title;propertySelect.append(option);});
const params = new URLSearchParams(location.search);
const inquiry = params.get('inquiry');
if (['requirements', 'property', 'visit', 'contact'].includes(inquiry)) typeSelect.value = inquiry;
if (inquiry === 'investment') {
  typeSelect.value = 'requirements';
  document.getElementById('inquiry-message').placeholder =
    'Share your organisation, country, preferred area, acreage, budget and acquisition timeline.';
}
if (landInventory.some(p => p.id === params.get('property'))) propertySelect.value = params.get('property');
let requestId=crypto.randomUUID(),sending=false;
function syncVisitFields(){const visiting=typeSelect.value==='visit';document.querySelectorAll('.visit-field').forEach(el=>el.hidden=!visiting);for(const field of [dateInput,timeSelect]){field.disabled=!visiting;field.required=visiting;}dateInput.min=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Nairobi',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());document.getElementById('inquiry-heading').textContent=visiting?'Arrange your site visit':'Your land inquiry';submit.firstChild.textContent=visiting?'Send Site Visit Request':'Send Enquiry';}
function resetForm(){form.reset();form.hidden=false;review.hidden=true;feedback.textContent='';requestId=crypto.randomUUID();syncVisitFields();}
typeSelect.addEventListener('change',syncVisitFields);syncVisitFields();
form.addEventListener('input',()=>{if(!sending){feedback.textContent='';requestId=crypto.randomUUID();}dateInput.setCustomValidity('');});
form.addEventListener('change',()=>{if(!sending){feedback.textContent='';requestId=crypto.randomUUID();}});
form.addEventListener('submit',async event=>{event.preventDefault();if(sending||!form.reportValidity())return;const values=Object.fromEntries(new FormData(form));values.id=requestId;sending=true;submit.disabled=true;form.setAttribute('aria-busy','true');submit.firstChild.textContent='Sending…';feedback.textContent='Sending your enquiry…';const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
try{const response=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values),signal:controller.signal});let result;try{result=await response.json();}catch{throw new Error('Unable to confirm submission. Please try again or call Danlo.');}if(!response.ok||!result.received)throw new Error(result.error||'Your enquiry could not be saved. Please try again.');form.hidden=true;review.hidden=false;const selected=landInventory.find(p=>p.id===values.property);document.getElementById('inquiry-receipt').textContent='Reference: '+result.id+(selected?' · '+landSize(selected)+' — '+selected.title:'')+(values.type==='visit'?' · Requested '+values.visitDate+', '+values.visitTime+' (Kenya time).':'');document.getElementById('inquiry-success-title').textContent=values.type==='visit'?'Site visit request received.':'Enquiry received.';feedback.textContent='Your enquiry has been saved securely for Danlo to follow up.';document.getElementById('inquiry-success-title').focus({preventScroll:true});review.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});}
catch(error){feedback.textContent=error.name==='AbortError'?'The connection timed out. Your details are still here. Please retry; the same request will not be saved twice.':error.message;}
finally{clearTimeout(timeout);sending=false;submit.disabled=false;form.removeAttribute('aria-busy');syncVisitFields();}});
document.getElementById('new-inquiry').addEventListener('click',()=>{resetForm();document.getElementById('inquiry-name').focus();});
})();
