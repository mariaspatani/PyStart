import { supabase, isSupabaseConfigured } from './supabase';

function assertConfigured() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
    );
  }
}

export async function signInWithEmail({ email, password }) {
  assertConfigured();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw error;
  return data;
}

export async function signUpWithEmail({ fullName, email, password }) {
  assertConfigured();
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
    },
  });
  if (error) throw error;

  // If email confirmation is disabled in Supabase Auth, session is created immediately
  if (data.session && data.user) {
    await supabase.from('profiles').upsert(
      {
        id: data.user.id,
        full_name: fullName.trim(),
        email: email.trim(),
      },
      { onConflict: 'id' }
    );
  }

  return {
    ...data,
    hasSession: Boolean(data.session),
  };
}

export async function sendPasswordResetEmail(email) {
  assertConfigured();
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
}

export async function updateUserPassword(newPassword) {
  assertConfigured();
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  assertConfigured();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function updateUserProfile(userId, { fullName, avatarUrl }) {
  assertConfigured();
  const updates = {
    id: userId,
    full_name: fullName.trim(),
  };
  if (avatarUrl !== undefined) {
    updates.avatar_url = avatarUrl;
  }

  const { data, error } = await supabase
    .from('profiles')
    .upsert(updates, { onConflict: 'id' })
    .select()
    .single();

  if (error) throw error;

  await supabase.auth.updateUser({
    data: { full_name: fullName.trim() },
  });

  return data;
}
