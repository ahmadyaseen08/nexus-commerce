import { useState } from 'react';
import FormField from '../../components/ui/FormField';
import { useSubmitInquiry } from '../../hooks/useSubmitInquiry';
import { validateContactForm } from '../../utils/validators';
import './ContactPage.css';

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  const submitInquiry = useSubmitInquiry();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [sent, setSent] = useState(null);

  const bind = (field, autoComplete) => ({
    id: field,
    value: values[field],
    error: errors[field],
    autoComplete,
    onChange: (e) => setValues((prev) => ({ ...prev, [field]: e.target.value })),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateContactForm(values);
    setErrors(found);
    setFormError('');
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    const result = submitInquiry(values);
    if (!result.ok) {
      setFormError(result.errors.join(' '));
      return;
    }
    setSent({ name: values.name.trim(), email: values.email.trim().toLowerCase() });
    setValues(INITIAL);
  };

  return (
    <div className="contact">
      <div className="page-header">
        <h1>Contact us</h1>
        <p className="text-muted">Questions about an order or a product? Send us a message.</p>
      </div>

      {sent ? (
        <div className="card contact__done" role="status">
          <h2>Message sent</h2>
          <p>Thanks, {sent.name.split(' ')[0]}. We'll reply to {sent.email}.</p>
          <button type="button" className="btn btn-outline" onClick={() => setSent(null)}>Send another message</button>
        </div>
      ) : (
        <form className="card contact__form" onSubmit={handleSubmit} noValidate>
          {formError && <p className="error-text" role="alert">{formError}</p>}
          <div className="contact__grid">
            <FormField label="Your name" {...bind('name', 'name')} />
            <FormField label="Email" type="email" {...bind('email', 'email')} />
          </div>
          <FormField label="Subject" {...bind('subject')} maxLength={120} />
          <FormField label="Message" multiline rows={6} {...bind('message')} maxLength={2000} />
          <button type="submit" className="btn btn-primary">Send message</button>
        </form>
      )}
    </div>
  );
}
