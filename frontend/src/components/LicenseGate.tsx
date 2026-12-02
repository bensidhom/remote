import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { acceptLicense } from '../lib/access';
import { Button, GradientText, Aurora } from './ui';

/** Full-screen license/terms acknowledgement shown once before the app loads. */
const LicenseGate: React.FC<{ onAccept: () => void }> = ({ onAccept }) => {
  const [agreed, setAgreed] = useState(false);

  const proceed = () => {
    if (!agreed) return;
    acceptLicense();
    onAccept();
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-950">
      <Aurora intensity="soft" />
      <div className="relative w-full max-w-2xl glass-strong rounded-3xl border border-slate-700/70 shadow-2xl p-8 animate-scale-in">
        <div className="flex items-center gap-3 mb-5">
          <span className="grid place-items-center w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-300">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <div>
            <GradientText as="h1" className="text-2xl tracking-tight">BridgeGuard — License & Terms</GradientText>
            <p className="text-sm text-slate-400">Please review and accept before continuing.</p>
          </div>
        </div>

        <div className="ui-scroll max-h-[42vh] overflow-auto rounded-2xl bg-slate-900/60 border border-slate-700/60 p-5 text-sm leading-relaxed text-slate-300 space-y-3">
          <p><strong>Software license.</strong> You may use, modify, and redistribute BridgeGuard's
          original source code under the{' '}
          <a className="underline" href="https://github.com/bensidhom/remote/blob/main/LICENSE"
            target="_blank" rel="noopener noreferrer">Apache License, Version 2.0</a>.
          Third-party components and assets retain their own licenses.</p>
          <p><strong>Inspection data and accounts.</strong> Use only data and accounts you are
          authorized to access. Follow the data owner's handling requirements, including NJDOT
          policies for NJDOT records. Keep credentials private.</p>
          <p><strong>Engineering use.</strong> Forecasts, cost estimates, and Bridgette responses
          are advisory. Rely on official inspections and licensed engineering judgment for decisions.</p>
        </div>

        <label className="flex items-center gap-3 mt-5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-5 h-5 rounded accent-brand-500"
          />
          <span className="text-sm text-slate-200">I have read and agree to the License & Terms.</span>
        </label>

        <div className="flex justify-end mt-6">
          <Button variant="primary" size="lg" disabled={!agreed} onClick={proceed}>
            Agree & Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LicenseGate;
