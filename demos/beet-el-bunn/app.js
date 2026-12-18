'use strict';
for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => {
    for (const tab of document.querySelectorAll('[data-filter]')) tab.setAttribute('aria-pressed', String(tab === button));
    for (const dish of document.querySelectorAll('[data-group]')) dish.hidden = button.dataset.filter !== 'all' && dish.dataset.group !== button.dataset.filter;
  });
}
for (const button of document.querySelectorAll('[data-dialog]')) {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(button.dataset.dialog);
    const plan = dialog.querySelector('#chosen-plan');
    if (plan) plan.textContent = button.dataset.plan;
    dialog.showModal();
  });
}
for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}
const form = document.querySelector('#appointment');
if (form) {
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const {service, day, time} = Object.fromEntries(new FormData(form));
    const status = document.getElementById('appointment-result');
    status.textContent = `معاينة فقط: ${service}، ${day} الساعة ${time}. مفيش حجز اتبعت.`;
    status.hidden = false;
  });
  form.addEventListener('input', () => { document.getElementById('appointment-result').hidden = true; });
}
