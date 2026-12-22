import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Activity, BadgeCheck, BookOpen, FileText, FolderKanban, Globe2, LayoutDashboard, LockKeyhole, LogOut, Send, ShieldCheck, UserRound } from "lucide-react";
import { workspaces, workspaceGroups, type WorkspaceId } from "./domain/workspaces";
import { authClient, getAdminToken } from "./auth/client";
import ContentManager from "./ContentManager";
import AuditLog from "./AuditLog";

type Locale = "ar" | "en";
type Overview = { owner: { email: string; name: string | null }; contentCounts: { contentType: string; status: string; total: number }[] };
const OWNER_EMAIL = "alkamlyrfat@gmail.com";
const workspaceIcons = {
  overview: LayoutDashboard,
  profile: UserRound,
  engineering: FolderKanban,
  research: BookOpen,
  content: FileText,
  publishing: Send,
  activity: Activity,
  system: LockKeyhole
};
const labels = {
  ar: {
    brand:"ARFAT ALKAMALI", portal:"بوابة الإدارة", heading:"مرحبًا بعودتك",
    hint:"أدخل بريد المالك وكلمة المرور للدخول إلى لوحة الإدارة.", email:"البريد الإلكتروني",
    password:"كلمة المرور", login:"تسجيل الدخول", loading:"جارٍ تسجيل الدخول...",
    ownerOnly:"الدخول مخصص لمالك المنصة فقط. التسجيل العام مغلق.",
    denied:"هذا الحساب غير مخوّل لإدارة المنصة. تأكد من استخدام حساب المالك.",
    error:"تعذر تسجيل الدخول. تحقق من البيانات وحاول مجددًا.", dashboard:"لوحة التحكم",
    welcome:"مرحبًا", overview:"نظرة عامة", total:"إجمالي السجلات", published:"منشور",
    drafts:"مسودات", archived:"مؤرشف", system:"حالة المنصة", auth:"جلسة المالك موثقة",
    db:"نجح آخر استعلام لقاعدة البيانات", pending:"تفعيل حساب المالك مطلوب", empty:"لا توجد سجلات محتوى بعد.",
    logout:"تسجيل الخروج", language:"English", live:"بيانات فعلية من قاعدة البيانات",
    noFake:"لا نعرض أرقامًا تجريبية أو بيانات غير موجودة.", ownerActive:"حساب المالك نشط",
    resetTitle:"إعادة تعيين كلمة المرور", newPassword:"كلمة المرور الجديدة",
    confirmPassword:"تأكيد كلمة المرور", reset:"حفظ كلمة المرور",
    resetMismatch:"كلمتا المرور غير متطابقتين.", resetSuccess:"تم تحديث كلمة المرور بنجاح.",
    resetError:"تعذر إعادة تعيين كلمة المرور. اطلب رابطًا جديدًا وحاول مجددًا.",
    resetSent:"أرسلنا تعليمات إعادة تعيين كلمة المرور إلى بريدك إذا كان مسجلًا.",
    resetRateLimited:"طلبات إعادة التعيين كثيرة. انتظر 15 دقيقة ثم حاول مجددًا.",
    forgot:"نسيت كلمة المرور؟",
    setupTitle:"إعداد حساب المالك", setupHint:"أنشئ بيانات الدخول الخاصة بمالك لوحة الإدارة. كلمة المرور تُحفظ مشفّرة ولا تُرسل إلى أي جهة أخرى.",
    setupSave:"حفظ بيانات المالك", setupPasswordHint:"من 12 إلى 128 حرفًا. تُقبل الحروف العربية والإنجليزية والأرقام والرموز، ولا يُشترط نوع محدد منها.", setupNetworkFailed:"تعذر الاتصال بخدمة الحفظ. تحقق من الإنترنت وحاول مجددًا.", setupEmailTaken:"هذا البريد مستخدم في حساب آخر. استخدم بريدًا تملكه وغير مستخدم.", invalidCredentials:"البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    setupInvalid:"رابط التهيئة غير صالح أو انتهت صلاحيته. اطلب رابط تهيئة جديدًا.",
    setupExisting:"حساب المالك مهيأ بالفعل. انتقل إلى تسجيل الدخول.",
    setupFailed:"تعذر إكمال العملية لسبب غير محدد. راجع تفاصيل الخطأ أدناه.",
    setupEmailInvalid:"صيغة البريد الإلكتروني غير صحيحة.",
    setupEmailMismatch:"هذا البريد لا يطابق بريد حساب المالك المسجل.",
    setupPasswordShort:"كلمة المرور قصيرة. الحد الأدنى 12 حرفًا.",
    setupPasswordLong:"كلمة المرور أطول من المسموح. الحد الأقصى 128 حرفًا.",
    setupDbDenied:"رفضت قاعدة البيانات صلاحية تنفيذ العملية. تم تحديد خلل صلاحيات الخادم.",
    setupDbUnavailable:"تعذر الاتصال بقاعدة البيانات. لم يتم تأكيد حفظ كلمة المرور.",
    setupHashFailed:"تعذر إنشاء تجزئة آمنة لكلمة المرور على الخادم.",
    setupWriteFailed:"تعذر كتابة كلمة المرور في سجل اعتماد المالك. لم يتم تأكيد الحفظ.",
    setupSavedSigninFailed:"تم حفظ كلمة المرور في قاعدة البيانات، لكن تسجيل الدخول التلقائي فشل. استخدم صفحة تسجيل الدخول بنفس البيانات.",
    setupSavedSessionFailed:"تم حفظ كلمة المرور وتسجيل الدخول، لكن تعذر تحميل بيانات لوحة الإدارة. أعد تحميل الصفحة.",
    loginLocked:"تم إيقاف محاولات الدخول مؤقتًا بعد خمس محاولات فاشلة. حاول بعد 15 دقيقة.",
    authTokenUnavailable:"تم قبول بيانات الدخول، لكن تعذر استخراج رمز جلسة Neon Auth. أعد المحاولة، وإذا تكرر الخطأ نحتاج فحص خدمة المصادقة.",
    authTokenMissing:"لم تُرجع خدمة المصادقة رمز جلسة. لم يتم فتح لوحة الإدارة.",
    adminSessionRejected:"تم تسجيل الدخول، لكن الخادم رفض رمز الجلسة. تحققنا من إعداد التحقق من الرمز ويجب إعادة المحاولة.",
    adminApiUnavailable:"تم تسجيل الدخول، لكن واجهة الإدارة لم تستجب بشكل سليم. أعد المحاولة لاحقًا.",
    authUnavailable:"تعذر الاتصال بخدمة المصادقة أو استعادة الجلسة.",
    authDiagnostic:"رفضت خدمة المصادقة الطلب. رمز التشخيص:"
  },
  en: {
    brand:"ARFAT ALKAMALI", portal:"Administration Portal", heading:"Welcome back",
    hint:"Enter the owner email and password to access the administration portal.", email:"Email address",
    password:"Password", login:"Sign in", loading:"Signing in...",
    ownerOnly:"Access is restricted to the platform owner. Public registration is disabled.",
    denied:"This account is not authorized to administer the platform. Use the owner account.",
    error:"Sign-in failed. Check your details and try again.", dashboard:"Dashboard",
    welcome:"Welcome", overview:"Overview", total:"Total records", published:"Published",
    drafts:"Drafts", archived:"Archived", system:"Platform status",
    auth:"Owner session verified", db:"Latest database query succeeded",
    pending:"Owner activation is pending", empty:"No content records yet.",
    logout:"Sign out", language:"العربية", live:"Live database data",
    noFake:"No sample figures or invented data are displayed.", ownerActive:"Owner account active",
    resetTitle:"Reset password", newPassword:"New password",
    confirmPassword:"Confirm password", reset:"Save password",
    resetMismatch:"The passwords do not match.", resetSuccess:"Your password was updated.",
    resetError:"Password reset failed. Request a new link and try again.",
    resetSent:"If the address is registered, password reset instructions have been sent.",
    resetRateLimited:"Too many reset requests. Wait 15 minutes and try again.",
    forgot:"Forgot password?",
    setupTitle:"Set up owner account", setupHint:"Create the private credentials for the administration owner. Your password is securely hashed and is not shared.",
    setupSave:"Save owner credentials", setupPasswordHint:"12–128 characters. Arabic and English letters, numbers, and symbols are accepted; no specific character mix is required.", setupNetworkFailed:"Could not reach the save service. Check your connection and try again.", setupEmailTaken:"This email is already used by another account. Use an email you own that is not already registered.", invalidCredentials:"The email address or password is incorrect.",
    setupInvalid:"The setup link is invalid or expired. Request a new setup link.",
    setupExisting:"The owner account is already initialized. Continue to sign in.",
    setupFailed:"The operation could not be completed for an unknown reason. See the error details below.",
    setupEmailInvalid:"The email address format is invalid.",
    setupEmailMismatch:"This email does not match the registered owner account.",
    setupPasswordShort:"The password is too short. Minimum length is 12 characters.",
    setupPasswordLong:"The password is too long. Maximum length is 128 characters.",
    setupDbDenied:"The database denied permission to perform this operation. A server permission issue was identified.",
    setupDbUnavailable:"The database connection failed. Password storage has not been confirmed.",
    setupHashFailed:"The server could not create a secure password hash.",
    setupWriteFailed:"The owner credential record could not be updated. Password storage has not been confirmed.",
    setupSavedSigninFailed:"The password was saved in the database, but automatic sign-in failed. Sign in manually with the same credentials.",
    setupSavedSessionFailed:"The password was saved and sign-in succeeded, but the admin data could not be loaded. Reload the page.",
    loginLocked:"Sign-in is temporarily locked after five failed attempts. Try again in 15 minutes.",
    authTokenUnavailable:"Credentials were accepted, but Neon Auth could not provide a session token. Retry; if it persists, the auth service needs inspection.",
    authTokenMissing:"The authentication service returned no session token. The admin portal was not opened.",
    adminSessionRejected:"Sign-in completed, but the server rejected the session token. Retry after the token validation fix.",
    adminApiUnavailable:"Sign-in completed, but the admin API did not respond correctly. Try again later.",
    authUnavailable:"Could not reach the authentication service or restore the session.",
    authDiagnostic:"The authentication service rejected the request. Diagnostic code:"
  }
} as const;

export default function App() {
  const [locale,setLocale] = useState<Locale>("ar");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [newPassword,setNewPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [resetMode,setResetMode] = useState(() => window.location.pathname === "/reset-password");
  const [setupMode,setSetupMode] = useState(() => window.location.pathname === "/owner-setup");
  const setupToken = new URLSearchParams(window.location.search).get("token") ?? "";
  const [busy,setBusy] = useState(true);
  const [submitting,setSubmitting] = useState(false);
  const [owner,setOwner] = useState<Overview["owner"] | null>(null);
  const [overview,setOverview] = useState<Overview | null>(null);
  const [error,setError] = useState("");
  const [section,setSection] = useState<WorkspaceId>("overview");
  const t = labels[locale];
  const currentWorkspace = workspaces[section];
  const totals = useMemo(() => {
    const rows = overview?.contentCounts ?? [];
    return {
      all: rows.reduce((n,r)=>n+r.total,0),
      published: rows.filter(r=>r.status==="published").reduce((n,r)=>n+r.total,0),
      drafts: rows.filter(r=>r.status==="draft"||r.status==="review").reduce((n,r)=>n+r.total,0),
      archived: rows.filter(r=>r.status==="archived").reduce((n,r)=>n+r.total,0)
    };
  },[overview]);

  async function refreshOwner() {
    const token = await getAdminToken();
    if (!token) throw new Error("AUTH_TOKEN_MISSING");
    const headers = { Authorization: `Bearer ${token}` };
    const [me,stats] = await Promise.all([
      fetch("/api/admin/me",{headers}), fetch("/api/admin/overview",{headers})
    ]);
    if (me.status===401 || stats.status===401) throw new Error("ADMIN_SESSION_REJECTED");
    if (me.status===403 || stats.status===403) throw new Error("OWNER_NOT_PROVISIONED");
    if (!me.ok || !stats.ok) throw new Error("ADMIN_API_UNAVAILABLE");
    const current = await me.json() as {owner:Overview["owner"]};
    setOwner(current.owner);
    setOverview(await stats.json() as Overview);
    setError("");
  }

  useEffect(() => {
    if (setupMode) { setBusy(false); return; }
    let active = true;
    authClient.getSession({ query: { disableCookieCache: true } }).then(async ({data}) => {
      if (data?.session) await refreshOwner();
    }).catch(()=>{ if(active) setError("AUTH_UNAVAILABLE"); })
      .finally(()=>{ if(active) setBusy(false); });
    return ()=>{ active=false; };
  },[]);

  async function requestPasswordReset() {
    setError("");
    if (email.trim().toLowerCase() !== OWNER_EMAIL) { setError("SIGN_IN_FAILED"); return; }
    setSubmitting(true);
    try {
      await authClient.requestPasswordReset({
        email: OWNER_EMAIL,
        redirectTo: window.location.origin + "/reset-password"
      });
      setError("RESET_SENT");
    } catch (reason) {
      const status = typeof reason === "object" && reason !== null && "status" in reason
        ? Number((reason as {status?:unknown}).status) : 0;
      setError(status === 429 ? "RESET_RATE_LIMITED" : "RESET_FAILED");
    }
    finally { setSubmitting(false); }
  }

  async function updatePassword(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token || newPassword.length < 12 || newPassword !== confirmPassword) {
      setError(newPassword !== confirmPassword ? "RESET_MISMATCH" : "RESET_FAILED");
      return;
    }
    setSubmitting(true);
    try {
      await authClient.resetPassword({ newPassword, token });
      window.history.replaceState({}, "", "/");
      setResetMode(false);
      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setError("RESET_SUCCESS");
    } catch { setError("RESET_FAILED"); }
    finally { setSubmitting(false); }
  }

  async function initializeOwner(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (!setupToken) { setError("SETUP_INVALID"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) { setError("SETUP_EMAIL_INVALID"); return; }
    if (password.length < 12) { setError("SETUP_PASSWORD_SHORT"); return; }
    if (password.length > 128) { setError("SETUP_PASSWORD_LONG"); return; }
    setSubmitting(true);
    try {
      let response: Response;
      try {
        response = await fetch("/api/owner/setup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ token: setupToken, email: normalizedEmail, password })
        });
      } catch {
        throw new Error("SETUP_NETWORK_FAILED");
      }
      const payload = await response.json().catch(() => ({})) as { code?: string; stage?: string; databaseCode?: string };
      if (!response.ok) {
        if (payload.code === "OWNER_ALREADY_INITIALIZED") throw new Error("SETUP_EXISTS");
        if (payload.code === "SETUP_TOKEN_INVALID") throw new Error("SETUP_INVALID");
        if (payload.code === "OWNER_EMAIL_MISMATCH") throw new Error("SETUP_EMAIL_MISMATCH");
        if (payload.code === "OWNER_EMAIL_TAKEN") throw new Error("SETUP_EMAIL_TAKEN");
        if (payload.code === "SETUP_EMAIL_INVALID") throw new Error("SETUP_EMAIL_INVALID");
        if (payload.code === "SETUP_PASSWORD_TOO_SHORT") throw new Error("SETUP_PASSWORD_SHORT");
        if (payload.code === "SETUP_PASSWORD_TOO_LONG") throw new Error("SETUP_PASSWORD_LONG");
        throw new Error("SETUP_SERVER_" + String(payload.code ?? response.status)
          + "_" + String(payload.stage ?? "UNKNOWN") + "_" + String(payload.databaseCode ?? ""));
      }
      const signedIn = await authClient.signIn.email({ email: normalizedEmail, password });
      if (signedIn.error) {
        setSetupMode(false);
        throw new Error("SETUP_SAVED_SIGNIN_FAILED");
      }
      window.history.replaceState({}, "", "/");
      setSetupMode(false);
      setPassword("");
      setConfirmPassword("");
      try { await refreshOwner(); }
      catch { throw new Error("SETUP_SAVED_SESSION_FAILED"); }
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "";
      setError(message === "SETUP_EXISTS" ? "SETUP_EXISTS"
        : message === "SETUP_INVALID" ? "SETUP_INVALID"
        : message === "SETUP_EMAIL_INVALID" ? "SETUP_EMAIL_INVALID"
        : message === "SETUP_EMAIL_MISMATCH" ? "SETUP_EMAIL_MISMATCH"
        : message === "SETUP_EMAIL_TAKEN" ? "SETUP_EMAIL_TAKEN"
        : message === "SETUP_PASSWORD_SHORT" ? "SETUP_PASSWORD_SHORT"
        : message === "SETUP_PASSWORD_LONG" ? "SETUP_PASSWORD_LONG"
        : message === "SETUP_SAVED_SIGNIN_FAILED" ? "SETUP_SAVED_SIGNIN_FAILED"
        : message === "SETUP_SAVED_SESSION_FAILED" ? "SETUP_SAVED_SESSION_FAILED"
        : message === "SETUP_NETWORK_FAILED" ? "SETUP_NETWORK_FAILED"
        : message.startsWith("SETUP_SERVER_") ? message : "SETUP_FAILED");
    } finally {
      setSubmitting(false);
    }
  }

  async function signIn(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setError("");
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const result = await authClient.signIn.email({ email: normalizedEmail, password });
      if (result.error) {
        const authError = result.error as { status?: number; code?: string; message?: string };
        const authCode = typeof authError.code === "string" && /^[A-Z0-9_]{1,64}$/i.test(authError.code)
          ? authError.code.toUpperCase() : "UNKNOWN";
        if (authError.status === 429 || authCode === "LOGIN_LOCKED") {
          setError("LOGIN_LOCKED");
          return;
        }
        if (authError.status === 401 || ["INVALID_EMAIL_OR_PASSWORD","INVALID_CREDENTIALS"].includes(authCode)) {
          setError("INVALID_CREDENTIALS");
          return;
        }
        setError(`AUTH_DIAGNOSTIC_${Number(authError.status) || 0}_${authCode}`);
        return;
      }
      await refreshOwner();
    } catch (reason) {
      const thrown = typeof reason === "object" && reason !== null
        ? reason as { message?: unknown; status?: unknown; code?: unknown; body?: { code?: unknown }; error?: { code?: unknown; status?: unknown } }
        : {};
      const code = typeof thrown.message === "string" ? thrown.message : "";
      const status = Number(thrown.status ?? thrown.error?.status) || 0;
      const rawCode = thrown.code ?? thrown.body?.code ?? thrown.error?.code;
      const authCode = typeof rawCode === "string" && /^[A-Z0-9_]{1,64}$/i.test(rawCode)
        ? rawCode.toUpperCase()
        : code === "Failed to fetch" ? "NETWORK_ERROR" : "REQUEST_REJECTED";
      setError(code.startsWith("AUTH_DIAGNOSTIC_") ? code
        : code === "OWNER_NOT_PROVISIONED" ? "OWNER_NOT_PROVISIONED"
        : code === "AUTH_TOKEN_UNAVAILABLE" ? "AUTH_TOKEN_UNAVAILABLE"
        : code === "AUTH_TOKEN_MISSING" ? "AUTH_TOKEN_MISSING"
        : code === "ADMIN_SESSION_REJECTED" ? "ADMIN_SESSION_REJECTED"
        : code.startsWith("ADMIN_API_UNAVAILABLE") ? "ADMIN_API_UNAVAILABLE"
        : status === 429 || authCode === "LOGIN_LOCKED" ? "LOGIN_LOCKED"
        : status === 401 || ["INVALID_EMAIL_OR_PASSWORD","INVALID_CREDENTIALS"].includes(authCode) ? "INVALID_CREDENTIALS"
        : `AUTH_DIAGNOSTIC_${status}_${authCode}`);
    } finally { setSubmitting(false); }
  }

  async function signOut() {
    await authClient.signOut(); setOwner(null); setOverview(null); setPassword(""); setError("");
  }

  if (busy) return <main className="loading" dir={locale==="ar"?"rtl":"ltr"}><ShieldCheck size={30}/><span>{t.loading}</span></main>;

  if (!owner && resetMode) return <main className="login-page" dir={locale==="ar"?"rtl":"ltr"}>
    <section className="login-card">
      <div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{t.portal}</small></div></div>
      <div className="login-top"><span><LockKeyhole size={14}/>{t.resetTitle}</span><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={15}/>{t.language}</button></div>
      <h1>{t.resetTitle}</h1>
      <form onSubmit={updatePassword}>
        <label htmlFor="new-password">{t.newPassword}</label><input id="new-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={newPassword} onChange={e=>setNewPassword(e.target.value)}/>
        <label htmlFor="confirm-password">{t.confirmPassword}</label><input id="confirm-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)}/>
        {error && <div className="error" role="alert">{error==="RESET_MISMATCH"?t.resetMismatch:error==="RESET_SUCCESS"?t.resetSuccess:t.resetError}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.reset}</button>
      </form>
    </section>
  </main>;

  if (!owner && setupMode) return <main className="credential-setup" dir={locale==="ar"?"rtl":"ltr"}>
    <section className="credential-panel">
      <div className="credential-mark"><ShieldCheck size={25}/></div>
      <div className="credential-kicker">ARFAT ALKAMALI · OWNER ACCESS</div>
      <div className="credential-heading"><h1>{locale==="ar"?"إعداد حساب المالك":"Owner account setup"}</h1><button type="button" onClick={()=>setLocale(locale==="ar"?"en":"ar")}>{t.language}</button></div>
      <p className="credential-description">{locale==="ar"?"أدخل بيانات الحساب التي تريد استخدامها للدخول. تُحفظ كلمة المرور كتجزئة آمنة داخل قاعدة البيانات، ولا تظهر لأحد.":"Enter the account details you want to use. Your password is securely hashed in the database and never displayed."}</p>
      <form className="credential-form" onSubmit={initializeOwner}>
        <label htmlFor="owner-setup-email">{locale==="ar"?"البريد الإلكتروني للحساب":"Account email"}</label>
        <input id="owner-setup-email" type="email" autoComplete="username" placeholder="name@example.com" required value={email} onChange={e=>setEmail(e.target.value)}/>
        <label htmlFor="owner-setup-password">{locale==="ar"?"كلمة المرور":"Password"}</label>
        <input id="owner-setup-password" type="password" autoComplete="new-password" placeholder={locale==="ar"?"أدخل كلمة مرورك الخاصة":"Create your password"} required minLength={12} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/>
        <small>{locale==="ar"?"12 إلى 128 حرفًا. يمكنك استخدام العربية والإنجليزية والأرقام والرموز.":"12–128 characters. Arabic, English, numbers and symbols are accepted."}</small>
        {(!setupToken || error) && <div className="credential-error" role="alert">{error==="SETUP_EXISTS"?t.setupExisting
          :error==="SETUP_INVALID"||!setupToken?t.setupInvalid
          :error==="SETUP_EMAIL_INVALID"?t.setupEmailInvalid
          :error==="SETUP_EMAIL_MISMATCH"?t.setupEmailMismatch
          :error==="SETUP_EMAIL_TAKEN"?t.setupEmailTaken
          :error==="SETUP_PASSWORD_SHORT"?t.setupPasswordShort
          :error==="SETUP_PASSWORD_LONG"?t.setupPasswordLong
          :error==="SETUP_SAVED_SIGNIN_FAILED"?t.setupSavedSigninFailed
          :error==="SETUP_SAVED_SESSION_FAILED"?t.setupSavedSessionFailed
          :error==="SETUP_NETWORK_FAILED"?t.setupNetworkFailed
          :error.startsWith("SETUP_SERVER_")?(()=>{const parts=error.split("_");return t.setupFailed+" ("+parts.slice(2).join(" / ")+")";})()
          :t.setupFailed}</div>}
        <button className="credential-submit" disabled={submitting || !setupToken}>{submitting?(locale==="ar"?"جارٍ الحفظ...":"Saving..."):(locale==="ar"?"حفظ بيانات الحساب":"Save account details")}</button>
      </form>
      <div className="credential-foot"><LockKeyhole size={15}/>{locale==="ar"?"هذه صفحة تهيئة خاصة لمرة واحدة. لا يوجد تسجيل عام.":"Private one-time setup. Public registration is disabled."}</div>
    </section>
  </main>;

  if (!owner) return <main className="login-page" dir={locale==="ar"?"rtl":"ltr"}>
    <section className="login-card">
      <div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{t.portal}</small></div></div>
      <div className="login-top"><span><LockKeyhole size={14}/> مساحة خاصة وآمنة</span><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={15}/>{t.language}</button></div>
      <h1>{t.heading}</h1><p className="muted">{t.hint}</p>
      <form onSubmit={signIn}>
        <label htmlFor="email">{t.email}</label><input id="email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/>
        <label htmlFor="password">{t.password}</label><input id="password" type="password" autoComplete="current-password" required minLength={12} value={password} onChange={e=>setPassword(e.target.value)}/>
        {error && <div className="error" role="status">{error==="OWNER_NOT_PROVISIONED"?t.denied:error==="LOGIN_LOCKED"?t.loginLocked:error==="RESET_SENT"?t.resetSent:error==="RESET_RATE_LIMITED"?t.resetRateLimited:error==="RESET_SUCCESS"?t.resetSuccess:error==="SETUP_SAVED_SIGNIN_FAILED"?t.setupSavedSigninFailed:error==="SETUP_SAVED_SESSION_FAILED"?t.setupSavedSessionFailed:error==="INVALID_CREDENTIALS"?t.invalidCredentials:error==="AUTH_TOKEN_UNAVAILABLE"?t.authTokenUnavailable:error==="AUTH_TOKEN_MISSING"?t.authTokenMissing:error==="ADMIN_SESSION_REJECTED"?t.adminSessionRejected:error==="ADMIN_API_UNAVAILABLE"?t.adminApiUnavailable:error==="AUTH_UNAVAILABLE"?t.authUnavailable:error.startsWith("AUTH_DIAGNOSTIC_")?`${t.authDiagnostic} ${error.slice("AUTH_DIAGNOSTIC_".length)}`:t.error}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.login}</button>
        <button type="button" className="forgot-password" disabled={submitting} onClick={()=>void requestPasswordReset()}>{t.forgot}</button>

      </form>
      <div className="owner-note"><ShieldCheck size={16}/>{t.ownerOnly}</div>
    </section>
  </main>;

  const cards = [{name:t.total,value:totals.all,icon:FolderKanban},{name:t.published,value:totals.published,icon:BadgeCheck},{name:t.drafts,value:totals.drafts,icon:BookOpen},{name:t.archived,value:totals.archived,icon:Activity}];
  const selectedWorkspace = workspaces[section];
  return <main className="dashboard" dir={locale==="ar"?"rtl":"ltr"}>
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{t.portal}</small></div></div>
      <div className="side-title">{t.dashboard}</div>
      <nav className="sidebar-nav" aria-label={locale==="ar"?"مساحات الإدارة":"Administration workspaces"}>
        {workspaceGroups.map(group=><div className="sidebar-nav-group" key={group.key}>
          <span className="side-group-title">{group.label[locale]}</span>
          {group.items.map(id=>{const Icon=workspaceIcons[id];const item=workspaces[id];return <button key={id} type="button" className={"side-link"+(section===id?" side-link-active":"")} aria-current={section===id?"page":undefined} onClick={()=>setSection(id)}>
            <Icon size={17}/><span>{item.label[locale]}</span>{item.availability==="planned"&&<small>{locale==="ar"?"لاحقًا":"Planned"}</small>}
          </button>;})}
        </div>)}
      </nav>
      <div className="side-bottom"><span><UserRound size={16}/>{owner.name||owner.email}</span><button onClick={signOut}><LogOut size={16}/>{t.logout}</button></div>
    </aside>
    <section className="main-area">
      <header>
        <div><small>{t.dashboard} / {selectedWorkspace.label[locale]}</small><strong>{selectedWorkspace.label[locale]}</strong><p className="header-description">{selectedWorkspace.description[locale]}</p></div>
        <div className="header-actions"><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={16}/>{t.language}</button></div>
      </header>
      {section==="activity"?<AuditLog locale={locale}/>:
       section==="system"?<div className="page"><section className="workspace-notice"><span className="notice-icon"><LockKeyhole size={22}/></span><div><h1>{selectedWorkspace.label[locale]}</h1><p>{selectedWorkspace.description[locale]}</p><strong>{locale==="ar"?"غير مفعّل — لا توجد واجهات تشغيل محمية مكتملة بعد.":"Not enabled — protected system APIs are not complete yet."}</strong></div></section></div>:
       section==="overview"?<div className="page"><div className="welcome"><span className="live"><Activity size={14}/>{t.live}</span><h1>{t.welcome}، {owner.name||owner.email}</h1><p>{t.noFake}</p></div>
        <div className="cards">{cards.map(card=>{const Icon=card.icon;return <article key={card.name}><span><Icon size={19}/></span><small>{card.name}</small><strong>{card.value.toLocaleString(locale)}</strong></article>})}</div>
        <section className="panel"><h2>{t.system}</h2><div className="status"><ShieldCheck size={18}/><span>{t.auth}</span><b>VERIFIED</b></div><div className="status"><Activity size={18}/><span>{t.db}</span><b>QUERY OK</b></div><div className="status"><UserRound size={18}/><span>{t.ownerActive}</span><b>ACTIVE</b></div>
          {overview?.contentCounts.length ? overview.contentCounts.map(row=><div className="status" key={row.contentType+row.status}><span>{row.contentType} · {row.status}</span><b>{row.total}</b></div>):<p className="empty">{t.empty}</p>}
        </section>
       </div>:
       <ContentManager key={section} locale={locale} allowedTypes={selectedWorkspace.contentTypes} statusFilter={selectedWorkspace.statusFilter} title={selectedWorkspace.label[locale]} description={selectedWorkspace.description[locale]}/>}
    </section>
  </main>;
}
