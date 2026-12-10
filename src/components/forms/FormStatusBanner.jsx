import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function FormStatusBanner({ status }) {
  if (!status) return null;

  if (status.type === 'success') {
    return (
      <div
        role="status"
        className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 space-y-1.5"
      >
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Enquiry submitted successfully!</p>
            <p className="text-xs text-emerald-800 mt-0.5">
              Reference ID: <span className="font-mono font-bold">{status.referenceCode}</span>
            </p>
            <p className="text-xs text-emerald-800 mt-1">{status.message}</p>
            {status.emailWarning && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-md">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Your enquiry is safely recorded in our database. Email alert note: {status.emailWarning}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900 flex items-start gap-2.5"
    >
      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
      <div className="text-sm">
        <p className="font-semibold">Unable to submit enquiry</p>
        <p className="text-xs text-rose-800 mt-0.5">{status.message}</p>
      </div>
    </div>
  );
}
