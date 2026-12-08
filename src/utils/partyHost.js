export function getPartyHost() {
  const envHost = import.meta.env.VITE_PARTYKIT_HOST;
  if (envHost && envHost.trim()) {
    return envHost.trim();
  }
  if (typeof window !== 'undefined' && window.location.hostname) {
    return `${window.location.hostname}:1999`;
  }
  return 'localhost:1999';
}

export function generateRoomCode(length = 5) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function generateParticipantId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `p_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
