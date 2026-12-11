export function encodeSessionSnapshot(data) {
  try {
    const payload = {
      u: data.uniqueToken || "",
      c: Array.isArray(data.centres) ? data.centres : [],
      sd: data.startDate || "",
      ed: data.endDate || "",
      fs: data.foundSlot || null,
      st: data.status || "ACTIVE",
    };
    const json = JSON.stringify(payload);
    if (typeof Buffer !== "undefined") {
      return Buffer.from(json, "utf-8").toString("base64url");
    }
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  } catch {
    return "";
  }
}

export function decodeSessionSnapshot(tokenStr) {
  if (!tokenStr || typeof tokenStr !== "string") return null;
  try {
    let json = "";
    if (typeof Buffer !== "undefined") {
      json = Buffer.from(tokenStr, "base64url").toString("utf-8");
    } else {
      const b64 = tokenStr.replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      json = new TextDecoder().decode(bytes);
    }
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object") return null;
    return {
      uniqueToken: parsed.u || "",
      centres: Array.isArray(parsed.c) ? parsed.c : [],
      startDate: parsed.sd || "",
      endDate: parsed.ed || "",
      foundSlot: parsed.fs || null,
      status: parsed.st || "ACTIVE",
    };
  } catch {
    return null;
  }
}

export function buildSharePath(uniqueToken, data) {
  if (!uniqueToken) return "/browser";
  const encoded = encodeSessionSnapshot({ ...data, uniqueToken });
  return encoded
    ? `/session/${encodeURIComponent(uniqueToken)}?s=${encoded}`
    : `/session/${encodeURIComponent(uniqueToken)}`;
}
