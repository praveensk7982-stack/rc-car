import { supabase } from '../supabaseClient';

/**
 * Returns the logged-in Supabase auth user id for insert payloads.
 * @returns {Promise<string>}
 */
export async function getAuthUserId() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;
  if (!user) {
    throw new Error('You must be logged in to create records.');
  }

  return user.id;
}
