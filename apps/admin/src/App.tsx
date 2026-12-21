import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Activity, BadgeCheck, BookOpen, FolderKanban, Globe2, LayoutDashboard, LockKeyhole, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { authClient, getAdminToken } from "./auth/client";
import ContentManager from "./ContentManager";
import AuditLog from "./AuditLog";

type Locale = "ar" | "en";
type Overview = { owner: { email: string; name: string | null }; contentCounts: { contentType: string; status: string; total: number }[] };
const OWNER_EMAIL = "alkamlyrfat@gmail.com";
const labels = {
  ar: {
    brand:"ARFAT ALKAMALI", portal:"بوابة الإدارة", heading:"مرحبًا بعودتك",
    hint:"أدخل بريد المالك وكلمة المرور للدخول إلى لوحة الإدارة.", email:"البريد الإلكتروني",
    password:"كلمة المرور", login:"تسجيل الدخول", loading:"جارٍ تسجيل الدخول...",
    ownerOnly:"الدخول مخصص لمالك المنصة فقط. التسجيل العام مغلق.",
    denied:"هذا الحساب غير مخوّل لإدارة المنصة. تأكد من استخدام حساب المالك.",
    error:"تعذر تسجيل الدخول. تحقق من البيانات وحاول مجددًا.", dashboard:"لوحة التحكم",
    welcome:"مرحبًا", overview:"نظرة عامة", total:"إجمالي السجلات", published:"منشور",
    drafts:"مسودات", archived:"مؤرشف", system:"حالة المنصة", auth:"المصادقة مهيأة",
    db:"قاعدة التطوير مهيأة", pending:"تفعيل حساب المالك مطلوب", empty:"لا توجد سجلات محتوى بعد.",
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
    setupSave:"حفظ بيانات المالك",
    setupInvalid:"رابط التهيئة غير صالح أو انتهت صلاحيته.", setupExisting:"تم إعداد حساب المالك مسبقًا.", setupFailed:"تعذر حفظ بيانات المالك. تحقق من البيانات وحاول مجددًا.",
    loginLocked:"تم إيقاف محاولات الدخول مؤقتًا بعد خمس محاولات فاشلة. حاول بعد 15 دقيقة."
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
    auth:"Authentication configured", db:"Development database configured",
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
    setupSave:"Save owner credentials",
    setupInvalid:"The setup link is invalid or expired.", setupExisting:"The owner account has already been initialized.", setupFailed:"Could not save owner credentials. Check the details and try again.",
    loginLocked:"Sign-in is temporarily locked after five failed attempts. Try again in 15 minutes."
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
  const [section,setSection] = useState<"overview"|"content"|"activity">("overview");
  const t = labels[locale];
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
    if (!token) { setOwner(null); return; }
    const headers = { Authorization: `Bearer ${token}` };
    const [me,stats] = await Promise.all([
      fetch("/api/admin/me",{headers}), fetch("/api/admin/overview",{headers})
    ]);
    if (me.status===403 || stats.status===403) { setError("OWNER_NOT_PROVISIONED"); setOwner(null); return; }
    if (!me.ok || !stats.ok) throw new Error("ADMIN_API_UNAVAILABLE");
    const current = await me.json() as {owner:Overview["owner"]};
    setOwner(current.owner);
    setOverview(await stats.json() as Overview);
    setError("");
  }

  useEffect(() => {
    let active = true;
    authClient.getSession().then(async ({data}) => {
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
    if (!setupToken || password.length < 12 || password.length > 128) {
      setError("SETUP_INVALID");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch("/api/owner/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ token: setupToken, email: email.trim(), password })
      });
      const payload = await response.json().catch(() => ({})) as { code?: string };
      if (!response.ok) {
        if (payload.code === "OWNER_ALREADY_INITIALIZED") throw new Error("SETUP_EXISTS");
        if (payload.code === "SETUP_TOKEN_INVALID") throw new Error("SETUP_INVALID");
        throw new Error("SETUP_SERVER_" + String(payload.code ?? response.status)
          + "_" + String((payload as {stage?:string}).stage ?? "UNKNOWN")
          + "_" + String((payload as {databaseCode?:string}).databaseCode ?? ""));
      }
      const signedIn = await authClient.signIn.email({ email: email.trim(), password });
      if (signedIn.error) {
        setSetupMode(false);
        throw new Error("SETUP_SAVED_SIGNIN_FAILED");
      }
      window.history.replaceState({}, "", "/");
      setSetupMode(false);
      setPassword("");
      setConfirmPassword("");
      await refreshOwner();
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "";
      setError(message === "SETUP_EXISTS" ? "SETUP_EXISTS"
        : message === "SETUP_INVALID" ? "SETUP_INVALID"
        : message === "SETUP_SAVED_SIGNIN_FAILED" ? "SETUP_SAVED_SIGNIN_FAILED"
        : message.startsWith("SETUP_SERVER_") ? message : "SETUP_FAILED");
    } finally {
      setSubmitting(false);
    }
  }

  async function signIn(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setError("");
    try {
      const result = await authClient.signIn.email({email,password});
      if (result.error) {
        const authError = result.error as { status?: number; code?: string; message?: string };
        if (authError.status === 429 || authError.code === "LOGIN_LOCKED") {
          setError("LOGIN_LOCKED");
          return;
        }
        throw new Error(authError.message || "SIGN_IN_FAILED");
      }
      await refreshOwner();
    } catch (reason) {
      setError(reason instanceof Error && reason.message==="OWNER_NOT_PROVISIONED" ? "OWNER_NOT_PROVISIONED" : "SIGN_IN_FAILED");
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

  if (!owner && setupMode) return <main className="login-page" dir={locale==="ar"?"rtl":"ltr"}>
    <section className="login-card">
      <div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{t.portal}</small></div></div>
      <div className="login-top"><span><LockKeyhole size={14}/>{t.setupTitle}</span><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={15}/>{t.language}</button></div>
      <h1>{t.setupTitle}</h1><p className="muted">{t.setupHint}</p>
      <form onSubmit={initializeOwner}>
        <label htmlFor="owner-setup-email">{t.email}</label><input id="owner-setup-email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/>
        <label htmlFor="owner-setup-password">{t.password}</label><input id="owner-setup-password" type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/>
        {(!setupToken || error) && <div className="error" role="alert">{error==="SETUP_EXISTS"?t.setupExisting:error==="SETUP_INVALID"||!setupToken?t.setupInvalid:error==="SETUP_SAVED_SIGNIN_FAILED"?"تم حفظ كلمة المرور، لكن تعذر إنشاء جلسة الدخول تلقائيًا. ارجع لتسجيل الدخول بنفس البيانات.":error.startsWith("SETUP_SERVER_")?t.setupFailed+" ("+error.slice(13)+")":t.setupFailed}</div>}
        <button className="submit" disabled={submitting || !setupToken}>{submitting?t.loading:t.setupSave}</button>
      </form>
      <div className="owner-note"><ShieldCheck size={16}/>{t.ownerOnly}</div>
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
        {error && <div className="error" role="status">{error==="OWNER_NOT_PROVISIONED"?t.denied:error==="LOGIN_LOCKED"?t.loginLocked:error==="RESET_SENT"?t.resetSent:error==="RESET_RATE_LIMITED"?t.resetRateLimited:error==="RESET_SUCCESS"?t.resetSuccess:t.error}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.login}</button>
        <button type="button" className="forgot-password" disabled={submitting} onClick={()=>void requestPasswordReset()}>{t.forgot}</button>

      </form>
      <div className="owner-note"><ShieldCheck size={16}/>{t.ownerOnly}</div>
    </section>
  </main>;

  const cards = [{name:t.total,value:totals.all,icon:FolderKanban},{name:t.published,value:totals.published,icon:BadgeCheck},{name:t.drafts,value:totals.drafts,icon:BookOpen},{name:t.archived,value:totals.archived,icon:Activity}];
  return <main className="dashboard" dir={locale==="ar"?"rtl":"ltr"}>
    <aside className="sidebar"><div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{t.portal}</small></div></div><div className="side-title">{t.dashboard}</div><div className="side-active"><LayoutDashboard size={18}/>{t.overview}</div><div className="side-bottom"><span><UserRound size={16}/>{owner.name||owner.email}</span><button onClick={signOut}><LogOut size={16}/>{t.logout}</button></div></aside>
    <section className="main-area"><header><div><small>{t.dashboard}</small><strong>{section==="overview"?t.overview:section==="content"?(locale==="ar"?"إدارة المحتوى":"Content management"):(locale==="ar"?"سجل النشاط":"Activity log")}</strong></div><div className="header-actions"><button className={section==="overview"?"active":""} onClick={()=>setSection("overview")}>{locale==="ar"?"نظرة عامة":"Overview"}</button><button className={section==="content"?"active":""} onClick={()=>setSection("content")}>{locale==="ar"?"المحتوى":"Content"}</button><button className={section==="activity"?"active":""} onClick={()=>setSection("activity")}>{locale==="ar"?"النشاط":"Activity"}</button><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={16}/>{t.language}</button></div></header>
      {section==="content"?<ContentManager locale={locale}/>:section==="activity"?<AuditLog locale={locale}/>:<div className="page"><div className="welcome"><span className="live"><Activity size={14}/>{t.live}</span><h1>{t.welcome}، {owner.name||owner.email}</h1><p>{t.noFake}</p></div>
        <div className="cards">{cards.map(card=>{const Icon=card.icon;return <article key={card.name}><span><Icon size={19}/></span><small>{card.name}</small><strong>{card.value.toLocaleString(locale)}</strong></article>})}</div>
        <section className="panel"><h2>{t.system}</h2><div className="status"><ShieldCheck size={18}/><span>{t.auth}</span><b>READY</b></div><div className="status"><Activity size={18}/><span>{t.db}</span><b>READY</b></div><div className="status"><UserRound size={18}/><span>{t.ownerActive}</span><b>ACTIVE</b></div>
          {overview?.contentCounts.length ? overview.contentCounts.map(row=><div className="status" key={row.contentType+row.status}><span>{row.contentType} · {row.status}</span><b>{row.total}</b></div>):<p className="empty">{t.empty}</p>}
        </section>
      </div>}
    </section>
  </main>;
}