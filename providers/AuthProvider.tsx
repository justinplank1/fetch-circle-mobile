import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { supabase } from '../utils/supabase';

type Ctx = {
  session: import('@supabase/supabase-js').Session | null;
  user: import('@supabase/supabase-js').User | null;
  loading: boolean;
  signInWithEmail: (email: string) => Promise<{ error?: string }>;
  verifyEmailOtp: (args: { email: string; token: string }) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<Ctx | null>(null);

export default function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Ctx['session']>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('[AuthProvider] Initializing - fetching current session');
    // seed current session
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('[AuthProvider] getSession error:', error.message);
      } else {
        console.log('[AuthProvider] getSession result:', {
          hasSession: !!data.session,
          userId: data.session?.user?.id,
          email: data.session?.user?.email,
        });
      }
      setSession(data.session ?? null);
      setLoading(false);
    });

    // subscribe to changes
    console.log('[AuthProvider] Setting up onAuthStateChange listener');
    const { data: sub } = supabase.auth.onAuthStateChange((event, sess) => {
      console.log('[AuthProvider] onAuthStateChange fired:', {
        event,
        hasSession: !!sess,
        userId: sess?.user?.id,
        email: sess?.user?.email,
      });
      setSession(sess ?? null);
    });
    return () => {
      console.log('[AuthProvider] Cleaning up auth listener');
      sub.subscription.unsubscribe();
    };
  }, []);

  const user = session?.user ?? null;

  async function signInWithEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    console.log('[AuthProvider] signInWithEmail called:', { email: normalizedEmail });

    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: { shouldCreateUser: true },
    });

    if (error) {
      console.error('[AuthProvider] signInWithOtp error:', error.message);
      return { error: error.message };
    }

    console.log('[AuthProvider] signInWithOtp success - OTP sent to:', normalizedEmail);
    return {};
  }

  async function verifyEmailOtp({ email, token }: { email: string; token: string }) {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedToken = token.trim();

    console.log('[AuthProvider] verifyEmailOtp called:', {
      email: normalizedEmail,
      token: normalizedToken,
      tokenLength: normalizedToken.length,
    });

    const { data, error } = await supabase.auth.verifyOtp({
      email: normalizedEmail,
      token: normalizedToken,
      type: 'email',
    });

    if (error) {
      console.error('[AuthProvider] verifyOtp error:', error.message);
      return { error: error.message };
    }

    console.log('[AuthProvider] verifyOtp success:', {
      userId: data.user?.id,
      email: data.user?.email,
      hasSession: !!data.session,
    });

    // ensure profile exists
    const u = data.user;
    if (u) {
      console.log('[AuthProvider] Upserting profile for user:', u.id);
      const { error: upsertError } = await supabase
        .from('profiles')
        .upsert({ id: u.id, email: u.email ?? '' }, { onConflict: 'id' });

      if (upsertError) {
        console.error('[AuthProvider] Profile upsert error:', upsertError.message);
        // Don't fail auth if profile upsert fails, just log it
      } else {
        console.log('[AuthProvider] Profile upserted successfully');
      }
    }

    return {};
  }

  async function signOut() {
    console.log('[AuthProvider] signOut called');
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('[AuthProvider] signOut error:', error.message);
    } else {
      console.log('[AuthProvider] signOut success');
    }
  }

  const value = useMemo<Ctx>(
    () => ({
      session,
      user,
      loading,
      signInWithEmail,
      verifyEmailOtp,
      signOut,
    }),
    [session, user, loading]
  );

  console.log('[AuthProvider] Current state:', {
    loading,
    hasSession: !!session,
    userId: user?.id,
  });

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
