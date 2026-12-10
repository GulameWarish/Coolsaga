import { supabase, isSupabaseConfigured } from '../integrations/supabase/client';
import { sendWeb3FormsNotification } from '../integrations/web3forms/sendNotification';

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim();
}

export function generateReferenceCode(prefix = 'CS') {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${datePart}-${randomPart}`;
}

const recentSubmissions = new Map();

export function isDuplicateSubmission(signature) {
  const now = Date.now();
  const last = recentSubmissions.get(signature);
  if (last && now - last < 30000) {
    return true;
  }
  recentSubmissions.set(signature, now);
  return false;
}

export async function uploadAttachment(file) {
  if (!file) return { path: null, error: null };
  if (!isSupabaseConfigured || !supabase) {
    return { path: null, error: 'Supabase Storage is not configured.' };
  }

  const maxBytes = 5 * 1024 * 1024;
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

  if (file.size > maxBytes) {
    return { path: null, error: 'Attachment must be 5 MB or smaller.' };
  }
  if (!allowedTypes.includes(file.type)) {
    return { path: null, error: 'Only PDF, JPG, PNG, or WebP files are allowed.' };
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `duct-enquiries/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from('enquiry-attachments')
    .upload(filePath, file, { contentType: file.type, upsert: false });

  if (error) {
    return { path: null, error: error.message };
  }
  return { path: filePath, error: null };
}

export async function submitEnquiryToBackend({
  table,
  payload,
  emailSubject,
  formName,
  referenceCode,
}) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      dbSaved: false,
      emailSent: false,
      referenceCode,
      error:
        'Database connection is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.',
    };
  }

  // Insert without .select() so strict RLS (no public SELECT) succeeds cleanly
  const { error: dbError } = await supabase.from(table).insert([payload]);

  if (dbError) {
    return {
      ok: false,
      dbSaved: false,
      emailSent: false,
      referenceCode,
      error: `Failed to save enquiry: ${dbError.message}`,
    };
  }

  // Independent Web3Forms email notification: never lose the enquiry if email fails
  const emailResult = await sendWeb3FormsNotification({
    subject: emailSubject,
    formName,
    referenceCode,
    fields: payload,
  });

  return {
    ok: true,
    dbSaved: true,
    emailSent: emailResult.sent,
    emailWarning: emailResult.sent ? null : emailResult.error,
    referenceCode,
    error: null,
  };
}
