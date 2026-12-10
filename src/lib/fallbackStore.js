/**
 * In-memory fallback store used when MONGODB_URI is not configured
 * or the database is unreachable, keeping all portal flows functional.
 */

function getStore() {
  if (!globalThis.__portalFallbackStore) {
    globalThis.__portalFallbackStore = {
      applications: new Map(),
      payments: new Map(),
      sessions: new Map(),
      supportMessages: [],
    };
  }
  return globalThis.__portalFallbackStore;
}

export function getFallbackApplication(userId) {
  return getStore().applications.get(String(userId)) || null;
}

export function upsertFallbackApplication(userId, data) {
  const key = String(userId);
  const existing = getStore().applications.get(key);
  const now = new Date().toISOString();
  const record = {
    _id: existing?._id || `app_${key}`,
    userId: key,
    licenceNumber: data.licenceNumber,
    preferredLocation: data.preferredLocation,
    startDate: new Date(data.startDate).toISOString(),
    endDate: new Date(data.endDate).toISOString(),
    status: existing?.status || "SUBMITTED",
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  getStore().applications.set(key, record);
  return record;
}

export function getFallbackPayment(userId) {
  return getStore().payments.get(String(userId)) || null;
}

export function saveFallbackPayment(userId, data) {
  const key = String(userId);
  const existing = getStore().payments.get(key);
  const now = new Date().toISOString();
  const record = {
    _id: existing?._id || `pay_${Date.now()}`,
    userId: key,
    paymentMethod: data.paymentMethod,
    amount: data.amount,
    transactionId: data.transactionId,
    receiptUrl: data.receiptUrl,
    status: "PENDING",
    rejectionReason: "",
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  getStore().payments.set(key, record);
  return record;
}

export function getFallbackSession(userId) {
  return getStore().sessions.get(String(userId)) || null;
}

export function getFallbackSessionByToken(uniqueToken) {
  for (const session of getStore().sessions.values()) {
    if (session.uniqueToken === uniqueToken) {
      return session;
    }
  }
  return null;
}

export function addFallbackSupportMessage(data) {
  const record = {
    _id: `msg_${Date.now()}`,
    ...data,
    createdAt: new Date().toISOString(),
  };
  getStore().supportMessages.push(record);
  return record;
}
