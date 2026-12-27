import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Activity, Award, BadgeCheck, BookOpen, BriefcaseBusiness, ChevronLeft, FileText, FolderKanban, Globe2, GraduationCap, Image, LayoutDashboard, Lightbulb, LogOut, Menu, Package, Plus, Settings2, ShieldCheck, Sparkles, UserRound, Users, Wrench, X } from "lucide-react";
import { authClient, getAdminToken } from "./auth/client";
import ContentManager from "./ContentManager";
import AuditLog from "./AuditLog";
import SettingsManager from "./SettingsManager";

type Locale = "ar" | "en";
type Overview = { owner: { email: string; name: string | null }; contentCounts: { contentType: string; status: string; total: number }[] };
const labels = {
  ar: {
    brand:"ARFAT ALKAMALI", portal:"بوابة الإدارة", heading:"مرحبًا بعودتك",
    hint:"سجّل الدخول إلى مساحة إدارة هويتك الرقمية.", email:"البريد الإلكتروني",
    password:"كلمة المرور", login:"تسجيل الدخول", loading:"جارٍ تسجيل الدخول...",
    ownerOnly:"الدخول مخصص لمالك المنصة فقط. التسجيل العام مغلق.",
    denied:"حساب الدخول غير مخوّل للوصول إلى لوحة الإدارة. تحقق من صلاحية المالك.",
    invalidCredentials:"البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    invalidOrigin:"تم رفض الطلب بسبب مصدر اتصال غير مسموح.",
    sessionMissing:"انتهت الجلسة أو لم توجد جلسة صالحة. سجّل الدخول مجددًا.",
    emailNotVerified:"يجب توثيق البريد الإلكتروني أولًا. أرسل رمز تحقق إلى بريدك.",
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
    verifyCode:"رمز التحقق المرسل إلى بريدك", verifyEmail:"تأكيد البريد الإلكتروني",
    verificationSent:"تم إرسال رمز التحقق. افحص صندوق الوارد والرسائل غير المرغوب فيها.",
    verificationError:"تعذر إرسال الرمز أو التحقق منه. اطلب رمزًا جديدًا.",
    emailVerified:"تم توثيق البريد الإلكتروني. جارٍ فتح حساب المالك...",
    verifyRequired:"يجب توثيق البريد الإلكتروني أولًا. أرسلنا رمز التحقق إلى بريدك.",
    loginLocked:"تم إيقاف محاولات الدخول مؤقتًا بعد خمس محاولات فاشلة. حاول بعد 15 دقيقة.",
    resetTitleLabel:"إعادة تعيين كلمة المرور"
  },
  en: {
    brand:"ARFAT ALKAMALI", portal:"Administration Portal", heading:"Welcome back",
    hint:"Sign in to manage your professional digital identity.", email:"Email address",
    password:"Password", login:"Sign in", loading:"Signing in...",
    ownerOnly:"Access is restricted to the platform owner. Public registration is disabled.",
    denied:"This account is not authorized to access the administration portal.",
    invalidCredentials:"The email address or password is incorrect.",
    invalidOrigin:"The request was rejected because its origin is not allowed.",
    sessionMissing:"The session is missing or invalid. Please sign in again.",
    emailNotVerified:"Verify your email address first. Send a verification code to your inbox.",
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
    verifyCode:"Verification code from your email", verifyEmail:"Verify email",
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
  const [section,setSection] = useState<"overview"|"content"|"activity"|"settings"|"media">("overview");
  const [activeType,setActiveType] = useState("");
  const [createRequest,setCreateRequest] = useState(0);
  const [mobileNav,setMobileNav] = useState(false);
  const t = labels[locale];

  // Keep the document-level locale in sync for accessibility and RTL/LTR navigation.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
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
    if (!me.ok || !stats.ok) {
      const failed = !me.ok ? me : stats;
      const body = await failed.clone().json().catch(()=>null) as {code?:string;error?:string}|null;
      const code = body?.code ?? (failed.status===403 ? "OWNER_FORBIDDEN" : "SESSION_MISSING");
      if (code === "EMAIL_NOT_VERIFIED") setVerificationMode(true);
      setError(code);
      setOwner(null);
      return;
    }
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
    if (!email.trim()) { setError("EMAIL_REQUIRED"); return; }
    try {
      const result = await (authClient as any).emailOtp.sendVerificationOtp({ email: email.trim(), type: "email-verification" });
      if (result?.error) {
        const code = typeof result.error.code === "string" ? result.error.code : "AUTH_REQUEST_FAILED";
        const status = typeof result.error.status === "number" ? result.error.status : undefined;
        console.warn("[auth]", { code: "OTP_SEND_FAILED", providerCode: code, status });
        setError(`VERIFICATION_FAILED:${code}${status ? `_HTTP_${status}` : ""}`);
        return;
      }
      setVerificationMode(true);
      setError("VERIFICATION_SENT");
    } catch (cause) {
      const failure = cause as { code?: unknown; status?: unknown };
      const code = typeof failure?.code === "string" ? failure.code : "AUTH_REQUEST_FAILED";
      const status = typeof failure?.status === "number" ? failure.status : undefined;
      console.warn("[auth]", { code: "OTP_SEND_FAILED", providerCode: code, status });
      setError(`VERIFICATION_FAILED:${code}${status ? `_HTTP_${status}` : ""}`);
    }
  }

  async function verifyOwnerEmail() {
    setError("");
    if (!email.trim() || !verificationCode.trim()) { setError("VERIFICATION_FAILED"); return; }
    try {
      const result = await (authClient as any).emailOtp.verifyEmail({ email: email.trim(), otp: verificationCode.trim() });
      if (result?.error) {
        const code = typeof result.error.code === "string" ? result.error.code : "OTP_VERIFICATION_FAILED";
        const status = typeof result.error.status === "number" ? result.error.status : undefined;
        console.warn("[auth]", { code: "OTP_VERIFY_FAILED", providerCode: code, status });
        setError(`VERIFICATION_FAILED:${code}${status ? `_HTTP_${status}` : ""}`);
        return;
      }
      setVerificationMode(false);
      setVerificationCode("");
      await refreshOwner();
      setError("EMAIL_VERIFIED");
    } catch (cause) {
      const failure = cause as { code?: unknown; status?: unknown };
      const code = typeof failure?.code === "string" ? failure.code : "OTP_VERIFICATION_FAILED";
      const status = typeof failure?.status === "number" ? failure.status : undefined;
      console.warn("[auth]", { code: "OTP_VERIFY_FAILED", providerCode: code, status });
      setError(`VERIFICATION_FAILED:${code}${status ? `_HTTP_${status}` : ""}`);
    }
  }

  async function requestPasswordReset() {
    setError("");
    if (!email.trim()) { setError("EMAIL_REQUIRED"); return; }
    try {
      await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: window.location.origin + "/reset-password"
      });
      setError("RESET_SENT");
    } catch { setError("RESET_FAILED"); }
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
        const code = String(authError.code ?? "");
        if (code === "EMAIL_NOT_VERIFIED" || authError.status === 403 && /EMAIL_NOT_VERIFIED/i.test(authError.message ?? "")) {
          setVerificationMode(true);
          setError("EMAIL_NOT_VERIFIED");
          return;
        }
        if (code === "INVALID_CREDENTIALS" || code === "INVALID_EMAIL_OR_PASSWORD") { setError("INVALID_CREDENTIALS"); return; }
        if (code === "INVALID_ORIGIN") { setError("INVALID_ORIGIN"); return; }
        if (code === "OWNER_FORBIDDEN") { setError("OWNER_FORBIDDEN"); return; }
        throw new Error(code || authError.message || "SIGN_IN_FAILED");
      }
      await refreshOwner();
    } catch (reason) {
      const code = reason instanceof Error ? reason.message : "SIGN_IN_FAILED";
      setError(["INVALID_CREDENTIALS","INVALID_ORIGIN","EMAIL_NOT_VERIFIED","OWNER_FORBIDDEN","SESSION_MISSING"].includes(code) ? code : "SIGN_IN_FAILED");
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
        <label htmlFor="password">{t.password}</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/>
        {error && <div className="error" role="status">{error==="OWNER_FORBIDDEN"||error==="OWNER_NOT_PROVISIONED"?t.denied:error==="INVALID_CREDENTIALS"?t.invalidCredentials:error==="INVALID_ORIGIN"?t.invalidOrigin:error==="SESSION_MISSING"?t.sessionMissing:error==="EMAIL_NOT_VERIFIED"||error==="VERIFY_REQUIRED"?t.verifyRequired:error==="LOGIN_LOCKED"?t.loginLocked:error==="RESET_SENT"?t.resetSent:error==="RESET_SUCCESS"?t.resetSuccess:error==="EMAIL_VERIFIED"?t.emailVerified:error==="VERIFICATION_SENT"?t.verificationSent:error.startsWith("VERIFICATION_FAILED:")?`${t.verificationError} (${error.slice("VERIFICATION_FAILED:".length)})`:error==="VERIFICATION_FAILED"?t.verificationError:error==="EMAIL_REQUIRED"?(locale==="ar"?"أدخل البريد الإلكتروني أولًا.":"Enter your email address first."):t.error}</div>}
        <button className="submit" disabled={submitting}>{submitting?t.loading:t.login}</button>
        <button type="button" className="forgot-password" onClick={()=>void sendVerificationCode()}>{t.sendVerification}</button>
        <button type="button" className="forgot-password" onClick={()=>void requestPasswordReset()}>{t.forgot}</button>
        {verificationMode&&<div className="verification-form">
          <label htmlFor="verification-code">{t.verifyCode}</label>
          <input id="verification-code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} required value={verificationCode} onChange={e=>setVerificationCode(e.target.value)}/>
          <button className="submit" type="button" onClick={()=>void verifyOwnerEmail()}>{t.verifyEmail}</button>
        </div>}
      </form>
      <div className="owner-note"><ShieldCheck size={16}/>{t.ownerOnly}</div>
    </section>
  </main>;

  const typeGroups = [
    {title:locale==="ar"?"الهوية والمسار":"Identity & journey",items:[["profile",locale==="ar"?"الملف الشخصي":"Profile",UserRound],["education",locale==="ar"?"التعليم":"Education",GraduationCap],["experience",locale==="ar"?"الخبرات":"Experience",BriefcaseBusiness]]},
    {title:locale==="ar"?"الأعمال والمعرفة":"Work & knowledge",items:[["project",locale==="ar"?"المشاريع":"Projects",FolderKanban],["product",locale==="ar"?"المنتجات":"Products",Package],["credential",locale==="ar"?"الشهادات":"Credentials",BadgeCheck],["skill",locale==="ar"?"المهارات":"Skills",Wrench],["lab",locale==="ar"?"المختبرات":"Labs",Lightbulb],["research",locale==="ar"?"الأبحاث":"Research",FileText]]},
    {title:locale==="ar"?"الحضور والمساهمات":"Presence & contributions",items:[["organization",locale==="ar"?"المنظمات":"Organizations",Users],["contribution",locale==="ar"?"المساهمات":"Contributions",Award],["publication",locale==="ar"?"المنشورات":"Publications",FileText],["award",locale==="ar"?"الجوائز":"Awards",Award],["achievement",locale==="ar"?"الإنجازات":"Achievements",Sparkles]]}
  ] as const;
  const cards = [{name:t.total,value:totals.all,icon:FolderKanban,tone:"blue"},{name:t.published,value:totals.published,icon:BadgeCheck,tone:"green"},{name:t.drafts,value:totals.drafts,icon:BookOpen,tone:"amber"},{name:t.archived,value:totals.archived,icon:Activity,tone:"slate"}];
  const nav=(target:"overview"|"content"|"activity"|"media"|"settings",type="")=>{setSection(target);setActiveType(type);setMobileNav(false);};
  const sectionTitle=section==="overview"?t.overview:section==="content"?(activeType?typeGroups.flatMap(g=>g.items).find(i=>i[0]===activeType)?.[1]:(locale==="ar"?"كل المحتوى":"All content")):section==="activity"?(locale==="ar"?"سجل النشاط":"Activity log"):section==="media"?(locale==="ar"?"مكتبة الوسائط":"Media library"):(locale==="ar"?"إعدادات الموقع":"Site settings");
  return <main className={"dashboard"+(mobileNav?" nav-open":"")} dir={locale==="ar"?"rtl":"ltr"}>
    <div className="mobile-scrim" onClick={()=>setMobileNav(false)} />
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><ShieldCheck/></span><div><strong>{t.brand}</strong><small>{locale==="ar"?"مركز التحكم الرقمي":"DIGITAL CONTROL CENTER"}</small></div><button className="mobile-close" onClick={()=>setMobileNav(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="side-caption">{locale==="ar"?"مساحة العمل":"WORKSPACE"}</div>
      <button className={"nav-link"+(section==="overview"?" selected":"")} onClick={()=>nav("overview")}><LayoutDashboard size={17}/><span>{t.overview}</span></button>
      <button className={"nav-link"+(section==="content"&&!activeType?" selected":"")} onClick={()=>nav("content")}><FolderKanban size={17}/><span>{locale==="ar"?"كل المحتوى":"All content"}</span><b>{totals.all}</b></button>
      {typeGroups.map(group=><div className="nav-group" key={group.title}><div className="side-caption">{group.title}</div>{group.items.map(([type,label,Icon])=><button key={type} className={"nav-link sub-link"+(section==="content"&&activeType===type?" selected":"")} onClick={()=>nav("content",type)}><Icon size={16}/><span>{label}</span></button>)}</div>)}
      <div className="side-caption">{locale==="ar"?"إدارة المنصة":"PLATFORM"}</div>
      <button className={"nav-link"+(section==="media"?" selected":"")} onClick={()=>nav("media")}><Image size={17}/><span>{locale==="ar"?"مكتبة الوسائط":"Media library"}</span><small>{locale==="ar"?"قريبًا":"Soon"}</small></button>
      <button className={"nav-link"+(section==="settings"?" selected":"")} onClick={()=>nav("settings")}><Settings2 size={17}/><span>{locale==="ar"?"إعدادات الموقع":"Site settings"}</span><small>{locale==="ar"?"قريبًا":"Soon"}</small></button>
      <button className={"nav-link"+(section==="activity"?" selected":"")} onClick={()=>nav("activity")}><Activity size={17}/><span>{locale==="ar"?"النشاط والتدقيق":"Activity & audit"}</span></button>
      <div className="side-bottom"><div className="owner-chip"><span className="owner-avatar"><UserRound size={17}/></span><div><strong>{owner.name||owner.email}</strong><small>{locale==="ar"?"مالك المنصة":"Platform owner"}</small></div></div><button onClick={signOut}><LogOut size={16}/>{t.logout}</button></div>
    </aside>
    <section className="main-area">
      <header className="admin-topbar"><div className="topbar-left"><button className="mobile-menu" onClick={()=>setMobileNav(true)} aria-label="Open menu"><Menu size={20}/></button><div><small>{locale==="ar"?"بوابة الإدارة / مساحة العمل":"ADMIN PORTAL / WORKSPACE"}</small><strong>{sectionTitle}</strong></div></div><div className="header-actions"><span className="topbar-status"><i/>{locale==="ar"?"بيئة التطوير":"DEVELOPMENT"}</span><button onClick={()=>setLocale(locale==="ar"?"en":"ar")}><Globe2 size={16}/>{t.language}</button></div></header>
      {section==="content"?<ContentManager locale={locale} initialType={activeType} createRequest={createRequest}/>:section==="activity"?<AuditLog locale={locale}/>:section==="settings"?<SettingsManager locale={locale}/>:section==="media"?<div className="page"><section className="coming-panel"><span className="coming-icon"><Image size={24}/></span><h1>{sectionTitle}</h1><p>{locale==="ar"?"بنية مكتبة الوسائط موجودة في قاعدة البيانات، لكن رفع الملفات يحتاج ربط مزود تخزين وتوقيع روابط آمنة. لم نفعّل رفعًا وهميًا أو تخزينًا غير موجود.":"The media library schema exists, but uploads require a storage provider and secure signed URLs. No fake upload controls are enabled."}</p><button className="manager-secondary" onClick={()=>nav("content")}><FolderKanban size={16}/>{locale==="ar"?"العودة إلى إدارة المحتوى":"Back to content"}</button></section></div>:<div className="page">
        <div className="dashboard-welcome"><div><span className="live"><Activity size={14}/>{t.live}</span><h1>{locale==="ar"?"مساحة إدارة الهوية الرقمية":"Digital identity workspace"}</h1><p>{locale==="ar"?"إدارة المحتوى المهني من مركز واحد، مع متابعة النشر والتحديثات.":"Manage your professional presence from one place."}</p></div><button className="welcome-action" onClick={()=>{setActiveType("");setSection("content");setCreateRequest(v=>v+1);}}><Plus size={17}/>{locale==="ar"?"إضافة محتوى جديد":"Create content"}</button></div>
        <div className="cards">{cards.map(card=>{const Icon=card.icon;return <article key={card.name} className={"metric-card "+card.tone}><span><Icon size={19}/></span><small>{card.name}</small><strong>{card.value.toLocaleString(locale)}</strong><em>{locale==="ar"?"من قاعدة البيانات":"DATABASE"}</em></article>})}</div>
        <div className="overview-grid"><section className="panel breakdown-panel"><div className="panel-heading"><div><h2>{locale==="ar"?"توزيع المحتوى":"Content distribution"}</h2><p>{locale==="ar"?"السجلات حسب النوع والحالة":"Records by type and lifecycle"}</p></div><button onClick={()=>nav("content")}>{locale==="ar"?"إدارة المحتوى":"Manage"}<ChevronLeft size={15}/></button></div>
          {overview?.contentCounts.length? <div className="distribution-list">{Object.entries(overview.contentCounts.reduce((acc,row)=>{acc[row.contentType]=(acc[row.contentType]||0)+row.total;return acc;},{} as Record<string,number>)).sort((a,b)=>b[1]-a[1]).map(([type,count])=><button key={type} className="distribution-row" onClick={()=>nav("content",type)}><span>{typeGroups.flatMap(g=>g.items).find(i=>i[0]===type)?.[1]||type}</span><div className="distribution-track"><i style={{width:(totals.all?count/totals.all*100:0)+"%"}}/></div><b>{count}</b></button>)}</div>:<p className="empty">{t.empty}</p>}
        </section><section className="panel workflow-panel"><div className="panel-heading"><div><h2>{locale==="ar"?"حالة المنصة":"Platform status"}</h2><p>{locale==="ar"?"مؤشرات الاتصال والتشغيل":"Connection and runtime indicators"}</p></div><ShieldCheck size={20}/></div><div className="status"><ShieldCheck size={18}/><span>{t.auth}</span><b>READY</b></div><div className="status"><Activity size={18}/><span>{t.db}</span><b>READY</b></div><div className="status"><UserRound size={18}/><span>{t.ownerActive}</span><b>ACTIVE</b></div><div className="workflow-note"><Sparkles size={16}/>{locale==="ar"?"المحتوى الجديد يبدأ كمسودة، ثم ينتقل للمراجعة قبل النشر.":"New content starts as draft, then moves through review before publishing."}</div></section></div>
        <section className="panel quick-panel"><div className="panel-heading"><div><h2>{locale==="ar"?"وصول سريع للأقسام":"Quick access"}</h2><p>{locale==="ar"?"انتقل مباشرة إلى نوع المحتوى الذي تريد إدارته":"Jump to the content type you want to manage"}</p></div></div><div className="quick-grid">{typeGroups.flatMap(g=>g.items).map(([type,label,Icon])=><button key={type} onClick={()=>nav("content",type)}><Icon size={17}/><span>{label}</span><ChevronLeft size={14}/></button>)}</div></section>
      </div>}
    </section>
  </main>;
}