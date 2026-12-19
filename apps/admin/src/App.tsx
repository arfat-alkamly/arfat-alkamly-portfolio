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
    denied:"تعذر اعتماد حساب المالك. أكمل توثيق البريد الإلكتروني وتأكد من تطابق حساب الدخول مع صلاحية المالك.",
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
    forgot:"نسيت كلمة المرور؟", sendVerification:"إرسال رمز تحقق إلى البريد",
    verifyCode:"رمز الدخول المرسل إلى بريد المالك", verifyEmail:"دخول إلى لوحة الإدارة",
    verificationSent:"تم إرسال رمز التحقق. افحص صندوق الوارد والرسائل غير المرغوب فيها.",
    verificationError:"تعذر إرسال الرمز أو التحقق منه. اطلب رمزًا جديدًا.",
    emailVerified:"تم توثيق البريد الإلكتروني. جارٍ فتح حساب المالك...",
    verifyRequired:"يجب توثيق البريد الإلكتروني أولًا. أرسلنا رمز التحقق إلى بريدك.",
    loginLocked:"تم إيقاف محاولات الدخول مؤقتًا بعد خمس محاولات فاشلة. حاول بعد 15 دقيقة.",
    resetTitleLabel:"إعادة تعيين كلمة المرور"
  },
  en: {
    brand:"ARFAT ALKAMALI", portal:"Administration Portal", heading:"Welcome back",
    hint:"Enter the owner email and password to access the administration portal.", email:"Email address",
    password:"Password", login:"Sign in", loading:"Signing in...",
    ownerOnly:"Access is restricted to the platform owner. Public registration is disabled.",
    denied:"The owner session could not be authorized. Verify your email and ensure the signed-in account matches the active owner record.",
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
    forgot:"Forgot password?", sendVerification:"Send email verification code",
    verifyCode:"Sign-in code sent to the owner email", verifyEmail:"Enter administration",
    verificationSent:"A verification code was sent. Check your inbox and spam folder.",
    verificationError:"Could not send or verify the code. Request a new one.",
    emailVerified:"Email verified. Opening your owner account...",
    verifyRequired:"Verify your email before signing in. A verification code has been sent.",
    loginLocked:"Sign-in is temporarily locked after five failed attempts. Try again in 15 minutes.",
    resetTitleLabel:"Reset password"
  }
} as const;

export default function App() {
  const [locale,setLocale] = useState<Locale>("ar");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [newPassword,setNewPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [verificationCode,setVerificationCode] = useState("");
  const [verificationMode,setVerificationMode] = useState(false);
  const [resetMode,setResetMode] = useState(() => window.location.pathname === "/reset-password");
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

  async function sendVerificationCode() {
    setError("");
    if (email.trim().toLowerCase() !== OWNER_EMAIL) { setError("SIGN_IN_FAILED"); return; }
    try {
      const { error } = await (authClient as any).emailOtp.sendVerificationOtp({ email: OWNER_EMAIL, type: "email-verification" });
      if (error) throw error;
      setVerificationMode(true);
      setError("VERIFICATION_SENT");
    } catch { setError("VERIFICATION_FAILED"); }
  }

  async function verifyOwnerEmail() {
    setError("");
    if (email.trim().toLowerCase() !== OWNER_EMAIL || !verificationCode.trim()) { setError("VERIFICATION_FAILED"); return; }
    setSubmitting(true);
    try {
      const { error } = await (authClient as any).emailOtp.verifyEmail({ email: OWNER_EMAIL, otp: verificationCode.trim() });
      if (error) throw error;
      const login = await authClient.signIn.email({ email: OWNER_EMAIL, password });
      if (login.error) throw login.error;
      setVerificationMode(false);
      setVerificationCode("");
      await refreshOwner();
    } catch { setError("VERIFICATION_FAILED"); }
    finally { setSubmitting(false); }
  }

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
    } catch { setError("RESET_FAILED"); }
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
        if (authError.status === 403) {
          setVerificationMode(true);
          setError("VERIFY_REQUIRED");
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
        <label htmlFor="new-password">{t.newPassword}</label><input id="new-password" type="password" autoComplete="new-password" minLength={12} required value={newPassword} onChange={e=>setNewPassword(e.target.value)}/>
        <label htmlFor="confirm-password">{t.confirmPassword}</label><input id="confirm-password" type="password" autoComplete="new-password" minLength={12} required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)}/>
        {error && <div className="error" role="alert">{error==="RESET_MISMATCH"?t.resetMismatch:error==="RESET_SUCCESS"?t.resetSuccess:t.resetError}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.reset}</button>
      </form>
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
        {error && <div className="error" role="status">{error==="OWNER_NOT_PROVISIONED"?t.denied:error==="LOGIN_LOCKED"?t.loginLocked:error==="VERIFY_REQUIRED"?t.verifyRequired:error==="RESET_SENT"?t.resetSent:error==="RESET_SUCCESS"?t.resetSuccess:t.error}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.login}</button>
        <button type="button" className="forgot-password" disabled={submitting} onClick={()=>void requestPasswordReset()}>{t.forgot}</button>
        {verificationMode&&<div className="verification-form">
          <button type="button" className="forgot-password" disabled={submitting} onClick={()=>void sendVerificationCode()}>{t.sendVerification}</button>
          <label htmlFor="verification-code">{t.verifyCode}</label>
          <input id="verification-code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} value={verificationCode} onChange={e=>setVerificationCode(e.target.value)}/>
          <button className="submit" type="button" disabled={submitting} onClick={()=>void verifyOwnerEmail()}>{submitting?t.loading:t.verifyEmail}</button>
        </div>}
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