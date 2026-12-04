import { useState } from 'react';
import { Check, CircleAlert, Github, Instagram, Linkedin, Send, Youtube } from 'lucide-react';
import { socialLinks, subjects } from '../data/content.js';

const socialIcons = { github: Github, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };

const emptyForm = { nome: '', email: '', assunto: '', mensagem: '' };

const validate = (values) => {
  const errors = {};
  if (values.nome.trim().length < 2) errors.nome = 'Informe seu nome com pelo menos 2 caracteres.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Informe um e-mail válido, como nome@exemplo.com.';
  if (!values.assunto) errors.assunto = 'Escolha o tipo de projeto.';
  if (values.mensagem.trim().length < 10) errors.mensagem = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  return errors;
};

function Field({ label, name, error, children }) {
  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error ? (
        <p className="error" id={`${name}-erro`}>
          <CircleAlert size={14} aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState('idle');

  const update = (name) => (event) => {
    const next = { ...values, [name]: event.target.value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setAttempted(true);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus('sending');
    window.setTimeout(() => setStatus('sent'), 700);
  };

  const reset = () => {
    setValues(emptyForm);
    setErrors({});
    setAttempted(false);
    setStatus('idle');
  };

  const firstName = values.nome.trim().split(' ')[0];

  const props = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: update(name),
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-erro` : undefined
  });

  return (
    <section id="contato" className="section">
      <div className="container contact-grid">
        <div>
          <div className="section-head">
            <h2>Vamos conversar</h2>
            <p>Para produzir uma faixa, revisar uma mixagem ou construir uma interface, escreva pelo formulário ou procure nas redes.</p>
          </div>
          <ul className="social-list">
            {socialLinks.map((item) => {
              const Icon = socialIcons[item.key];
              return (
                <li key={item.key}>
                  <a className="social-link" href={item.href} target="_blank" rel="noopener noreferrer">
                    <Icon size={22} aria-hidden="true" />
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.desc}</small>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="panel form-panel">
          {status === 'sent' ? (
            <div className="confirm" role="status">
              <div className="confirm-icon">
                <Check size={26} aria-hidden="true" />
              </div>
              <h3>Mensagem enviada</h3>
              <p>Obrigado, {firstName}. Vou ler com atenção e responder para {values.email.trim()}.</p>
              <button type="button" className="btn" onClick={reset}>Enviar outra mensagem</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <Field label="Nome" name="nome" error={errors.nome}>
                <input type="text" autoComplete="name" {...props('nome')} />
              </Field>
              <Field label="E-mail" name="email" error={errors.email}>
                <input type="email" autoComplete="email" {...props('email')} />
              </Field>
              <Field label="Tipo de projeto" name="assunto" error={errors.assunto}>
                <select {...props('assunto')}>
                  <option value="">Selecione uma opção</option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </Field>
              <Field label="Mensagem" name="mensagem" error={errors.mensagem}>
                <textarea rows="5" {...props('mensagem')} />
              </Field>
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                <Send size={18} aria-hidden="true" />
                {status === 'sending' ? 'Enviando mensagem' : 'Enviar mensagem'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
