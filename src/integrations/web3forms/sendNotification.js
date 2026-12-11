import { COMPANY } from '../../config/company';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function sendWeb3FormsNotification({ subject, formName, referenceCode, fields }) {
  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY && !import.meta.env.VITE_WEB3FORMS_ACCESS_KEY.startsWith('YOUR_')
      ? import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
      : '8918e3bd-a129-4262-8a81-82935f451983';

  if (!accessKey) {
    return {
      sent: false,
      error: 'Web3Forms access key is not configured in environment variables.',
    };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `[CoolSaga] ${subject} (${referenceCode})`,
        from_name: `${COMPANY.name} Website`,
        replyto: fields.email || COMPANY.email,
        form_type: formName,
        reference_code: referenceCode,
        ...fields,
      }),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      return {
        sent: false,
        error: result.message || 'Web3Forms rejected the email notification request.',
      };
    }

    return { sent: true, error: null };
  } catch (err) {
    return {
      sent: false,
      error: err?.message || 'Network error while sending email notification.',
    };
  }
}
