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
    licenceNumber: data.licenceNumber ?? existing?.licenceNumber ?? "",
    preferredLocation:
      data.preferredLocation ?? existing?.preferredLocation ?? "",
    centres: data.centres ?? existing?.centres ?? [],
    alertNumbers: data.alertNumbers ?? existing?.alertNumbers ?? [],
    agreedTerms: data.agreedTerms ?? existing?.agreedTerms ?? false,
    startDate: new Date(
      data.startDate ?? existing?.startDate ?? now
    ).toISOString(),
    endDate: new Date(data.endDate ?? existing?.endDate ?? now).toISOString(),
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

export function upsertFallbackSession(userId, data) {
  const key = String(userId);
  const existing = getStore().sessions.get(key);
  const now = new Date().toISOString();
  const record = {
    _id: existing?._id || `sess_${key}`,
    userId: key,
    sessionLabel: data.sessionLabel ?? existing?.sessionLabel ?? "UK Cloud Browser",
    browserUrl:
      data.browserUrl ??
      existing?.browserUrl ??
      "https://driverpracticaltest.dvsa.gov.uk/application",
    uniqueToken:
      data.uniqueToken ??
      existing?.uniqueToken ??
      `sb-${Math.random().toString(36).slice(2, 10)}`,
    status: data.status ?? existing?.status ?? "ACTIVE",
    centres: data.centres !== undefined ? data.centres : existing?.centres ?? [],
    startDate:
      data.startDate !== undefined ? data.startDate : existing?.startDate ?? "",
    endDate:
      data.endDate !== undefined ? data.endDate : existing?.endDate ?? "",
    foundSlot: data.foundSlot !== undefined ? data.foundSlot : existing?.foundSlot ?? null,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };
  getStore().sessions.set(key, record);
  return record;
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
