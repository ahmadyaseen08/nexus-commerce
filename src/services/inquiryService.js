import { INQUIRY_STATUSES, STORAGE_KEYS } from '../constants';
import { nextSequentialId } from '../utils/id';
import * as storage from './storage';
import { customerService } from './customerService';

export const inquiryService = {
  getAll: () => storage.get(STORAGE_KEYS.inquiries, []),
  getById: (id) => inquiryService.getAll().find((i) => i.id === id) ?? null,

  /** Saves a contact-form message. Links it to a customer when the email is known. */
  create(info) {
    const inquiries = inquiryService.getAll();
    const email = info.email.trim().toLowerCase();
    const inquiry = {
      id: nextSequentialId('inq', inquiries.map((i) => i.id), { start: 1, pad: 3 }),
      customerId: customerService.getByEmail(email)?.id ?? null,
      name: info.name.trim(),
      email,
      subject: info.subject.trim(),
      message: info.message.trim(),
      status: 'new',
      replyNotes: '',
      createdAt: new Date().toISOString(),
    };
    if (!storage.set(STORAGE_KEYS.inquiries, [...inquiries, inquiry])) {
      return { ok: false, errors: ['Could not send your message. Please try again.'] };
    }
    return { ok: true, inquiry };
  },

  /** Admin: change status and/or internal reply notes. changes = { status?, replyNotes? } */
  update(id, changes) {
    if (changes.status !== undefined && !INQUIRY_STATUSES.includes(changes.status)) {
      return { ok: false, errors: ['Unknown inquiry status.'] };
    }
    const inquiries = inquiryService.getAll();
    if (!inquiries.some((i) => i.id === id)) return { ok: false, errors: ['Inquiry not found.'] };
    const next = inquiries.map((i) => (i.id === id ? { ...i, ...changes } : i));
    if (!storage.set(STORAGE_KEYS.inquiries, next)) {
      return { ok: false, errors: ['Could not save the change. Please try again.'] };
    }
    return { ok: true, inquiry: next.find((i) => i.id === id) };
  },
};
