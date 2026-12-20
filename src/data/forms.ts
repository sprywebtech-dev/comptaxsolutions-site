/** Field sets for the site's forms. formName values: keep in sync with REQUIRED in worker/index.js. */
import type { Field } from '../components/ui/Form.astro';

const leadFields: Field[] = [
  { name: 'name', label: 'Name', placeholder: 'Name', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, autocomplete: 'email' },
  { name: 'message', label: 'Message', type: 'textarea', placeholder: 'How can we help?', required: true },
];

/** "Reach Out" form in the footer of every page. */
export const footerForm = { formName: 'Footer Form', fields: leadFields };

/** "Lets Get Started Today" form on /contact-us/. Message is optional here, as on the original. */
export const contactForm = {
  formName: 'Contact Us Form',
  fields: leadFields.map((f) => (f.name === 'message' ? { ...f, required: false } : f)),
};
