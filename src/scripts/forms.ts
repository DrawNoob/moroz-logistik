import { LeadSubmitError, submitLead, type LeadSource } from '@/lib/submit-lead';

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const CALL_US = 'Bitte rufen Sie uns an oder versuchen Sie es später erneut.';
const errorMessages: Record<string, string> = {
  rate_limited: 'Zu viele Anfragen in kurzer Zeit. Bitte warten Sie eine Minute.',
  phone: 'Bitte eine gültige Telefonnummer eingeben.',
  email: 'Bitte eine gültige E-Mail-Adresse eingeben.',
  photo_size: 'Das Foto ist zu groß (max. 5 MB).',
  photo_type: 'Bitte nur Bilddateien hochladen.',
  network: `Keine Verbindung. ${CALL_US}`,
  unknown: `Senden fehlgeschlagen. ${CALL_US}`,
};

/** Max upload size, must match MAX_PHOTO_BYTES in worker/src/index.ts */
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

/** Returns the first invalid field inside `scope`, using native constraint validation. */
export function findInvalidField(scope: ParentNode): Field | undefined {
  return Array.from(scope.querySelectorAll<Field>('input, textarea, select')).find(
    (field) => !field.disabled && !field.checkValidity(),
  );
}

export function reportInvalid(field: Field) {
  field.reportValidity();
  field.focus();
}

export function openSuccessDialog() {
  document.querySelector<HTMLDialogElement>('#success-dialog')?.showModal();
}

interface LeadFormOptions {
  form: HTMLFormElement;
  source: LeadSource;
  /** Optional hook to run before sending (e.g. jump to the step with an error). Return false to abort. */
  beforeSubmit?: () => boolean;
  onSuccess?: () => void;
}

/** Wires a form to `submitLead()` with validation, busy state and an accessible status message. */
export function bindLeadForm({ form, source, beforeSubmit, onSuccess }: LeadFormOptions) {
  form.noValidate = true;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');

  const setStatus = (message: string) => {
    if (status) status.textContent = message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');

    if (beforeSubmit && !beforeSubmit()) return;
    const invalid = findInvalidField(form);
    if (invalid) {
      reportInvalid(invalid);
      return;
    }

    // Honeypot: real users never fill this hidden field.
    const data = new FormData(form);
    if (data.get('website')) return;
    data.delete('website');

    if (submit) submit.disabled = true;
    try {
      await submitLead(source, data);
      form.reset();
      onSuccess?.();
      openSuccessDialog();
    } catch (error) {
      console.error(error);
      const code = error instanceof LeadSubmitError ? error.code : 'unknown';
      setStatus(errorMessages[code] ?? errorMessages['unknown']!);
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}
