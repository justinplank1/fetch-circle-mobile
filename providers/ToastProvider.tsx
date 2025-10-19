// mobileapp/providers/ToastProvider.tsx
import { PropsWithChildren, createContext, useCallback, useContext, useState, useEffect } from 'react';
import { Toast, ToastKind } from '../components/ui/Toast';

type Ctx = { show: (msg: string, kind?: ToastKind, ms?: number) => void };
const ToastCtx = createContext<Ctx | null>(null);

export default function ToastProvider({ children }: PropsWithChildren) {
  const [msg, setMsg] = useState<string>('');
  const [kind, setKind] = useState<ToastKind>('info');
  const [visible, setVisible] = useState(false);
  const [dur, setDur] = useState(1800);

  const show = useCallback((m: string, k: ToastKind = 'info', ms = 1800) => {
    setMsg(m);
    setKind(k);
    setDur(ms);
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), dur);
    return () => clearTimeout(t);
  }, [visible, dur]);

  return (
    <ToastCtx.Provider value={{ show }}>
      {children}
      {visible && <Toast message={msg} kind={kind} />}
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
