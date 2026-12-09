function login(phone, code) {
  if (phone && code) {
    return { ok: true, token: "demo-token" };
  }
  return { ok: false, message: "参数错误" };
}
