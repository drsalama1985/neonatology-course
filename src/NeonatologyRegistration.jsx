import { useState, useEffect } from "react";
import {
  User, Mail, Phone, MapPin, Globe, GraduationCap,
  Building2, Calendar, Award, MessageSquare,
  CheckCircle2, ArrowLeft, ArrowRight, Send, Sparkles,
  Stethoscope, Baby, Heart, Check,
  AlertCircle, Star, Trophy, ClipboardCheck
} from "lucide-react";

export default function NeonatologyRegistration() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [data, setData] = useState({
    fullName: "",
    phone: "",
    countryCode: "+966",
    email: "",
    country: "",
    city: "",
    nationality: "",
    fellowshipStatus: "",
    trainingLevel: "",
    program: "",
    nicuYears: "",
    targetExams: [],
    examDate: "",
    examWhen: "",
    attempted: "",
    attempts: "",
    heardAbout: "",
    expectations: [],
    comments: "",
  });

  // Inject Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=Outfit:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);

  const update = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: null }));
  };

  const toggleArr = (key, value) => {
    setData(prev => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter(v => v !== value)
        : [...prev[key], value]
    }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: null }));
  };

  const sections = [
    {
      title: "Personal Information",
      subtitle: "Tell us about yourself",
      icon: User,
      color: "violet",
      gradient: "from-violet-500 to-fuchsia-500",
      bgGlow: "bg-violet-500",
      ring: "focus:ring-violet-400 focus:border-violet-500",
      btn: "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700",
      chip: "bg-violet-100 text-violet-700",
      check: "border-violet-500 bg-violet-500",
      activeBg: "bg-violet-50 border-violet-400",
    },
    {
      title: "Professional & Training",
      subtitle: "Your medical background",
      icon: Stethoscope,
      color: "sky",
      gradient: "from-sky-500 to-cyan-500",
      bgGlow: "bg-sky-500",
      ring: "focus:ring-sky-400 focus:border-sky-500",
      btn: "bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-700 hover:to-cyan-700",
      chip: "bg-sky-100 text-sky-700",
      check: "border-sky-500 bg-sky-500",
      activeBg: "bg-sky-50 border-sky-400",
    },
    {
      title: "Exam Status",
      subtitle: "Your board exam journey",
      icon: ClipboardCheck,
      color: "rose",
      gradient: "from-rose-500 to-pink-500",
      bgGlow: "bg-rose-500",
      ring: "focus:ring-rose-400 focus:border-rose-500",
      btn: "bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700",
      chip: "bg-rose-100 text-rose-700",
      check: "border-rose-500 bg-rose-500",
      activeBg: "bg-rose-50 border-rose-400",
    },
    {
      title: "Discovery & Goals",
      subtitle: "How we met & what you need",
      icon: Sparkles,
      color: "amber",
      gradient: "from-amber-500 to-orange-500",
      bgGlow: "bg-amber-500",
      ring: "focus:ring-amber-400 focus:border-amber-500",
      btn: "bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700",
      chip: "bg-amber-100 text-amber-700",
      check: "border-amber-500 bg-amber-500",
      activeBg: "bg-amber-50 border-amber-400",
    },
  ];

  const current = sections[step];
  const ActiveIcon = current.icon;

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!data.fullName.trim()) e.fullName = "Full name is required";
      if (!data.phone.trim() || data.phone.length < 7) e.phone = "Enter a valid phone number";
      if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email";
      if (!data.country.trim()) e.country = "Country is required";
      if (!data.city.trim()) e.city = "City is required";
      if (!data.nationality.trim()) e.nationality = "Nationality is required";
    }
    if (step === 1) {
      if (!data.fellowshipStatus) e.fellowshipStatus = "Please select an option";
      if (!data.trainingLevel) e.trainingLevel = "Please select an option";
      if (!data.program.trim()) e.program = "Program / hospital is required";
      if (!data.nicuYears) e.nicuYears = "Please select an option";
    }
    if (step === 2) {
      if (data.targetExams.length === 0) e.targetExams = "Select at least one exam";
      if (!data.examWhen) e.examWhen = "Please select an option";
      if (!data.attempted) e.attempted = "Please select an option";
      if (data.attempted === "Yes" && !data.attempts) e.attempts = "Please specify attempts";
    }
    if (step === 3) {
      if (!data.heardAbout) e.heardAbout = "Please select an option";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep()) {
      setStep(s => Math.min(s + 1, sections.length - 1));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const prev = () => {
    setStep(s => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const submit = async () => {
    if (!validateStep()) return;

    setSubmitting(true);

    // ⬇️⬇️⬇️ PASTE YOUR GOOGLE APPS SCRIPT URL HERE ⬇️⬇️⬇️
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxHMa7BshbrspoUG4kstMOCpPYsUenmQITsyOrlX9VQ4e8JceROj0fNNe-cCXLknR2K/exec";

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSubmitting(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitting(false);
      alert("Something went wrong. Please try again or contact us directly.");
    }
  };

  // ----- Reusable field components (use stable references) -----
  const Label = ({ children, required, icon: Icon }) => (
    <label className="flex items-center gap-2 mb-2 text-sm font-medium text-slate-700">
      {Icon && <Icon size={15} className={`text-${current.color}-500`} />}
      <span style={{ fontFamily: "'Outfit', sans-serif" }}>{children}</span>
      {required && <span className="text-rose-500">*</span>}
    </label>
  );

  const Err = ({ msg }) => msg ? (
    <div className="flex items-center gap-1.5 mt-1.5 text-xs text-rose-600">
      <AlertCircle size={13} /> <span>{msg}</span>
    </div>
  ) : null;

  const RadioCards = ({ value, onChange, options, error }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {options.map(opt => {
        const selected = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all
              ${selected
                ? `${current.activeBg} shadow-sm`
                : "bg-white border-slate-200 hover:border-slate-300"}`}
          >
            <span className={`flex items-center justify-center w-5 h-5 rounded-full border-2 transition
              ${selected ? current.check : "border-slate-300 bg-white"}`}>
              {selected && <Check size={12} className="text-white" strokeWidth={3} />}
            </span>
            <span className={`text-sm ${selected ? "font-semibold text-slate-800" : "text-slate-700"}`}
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
              {opt}
            </span>
          </button>
        );
      })}
    </div>
  );

  const CheckboxCards = ({ values, onToggle, options }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {options.map(opt => {
        const selected = values.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all
              ${selected
                ? `${current.activeBg} shadow-sm`
                : "bg-white border-slate-200 hover:border-slate-300"}`}
          >
            <span className={`flex items-center justify-center w-5 h-5 rounded-md border-2 transition
              ${selected ? current.check : "border-slate-300 bg-white"}`}>
              {selected && <Check size={12} className="text-white" strokeWidth={3} />}
            </span>
            <span className={`text-sm ${selected ? "font-semibold text-slate-800" : "text-slate-700"}`}
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
              {opt}
            </span>
          </button>
        );
      })}
    </div>
  );

  // Inline classes for inputs and selects (avoid component re-creation issues)
  const inputBaseClass = (error) => `w-full px-4 py-3 bg-white border-2 rounded-xl outline-none transition-all
    ${error ? "border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
      : `border-slate-200 ${current.ring} focus:ring-4 focus:ring-${current.color}-100`}
    text-slate-800 placeholder:text-slate-400`;

  const selectBaseClass = (error, hasValue) => `w-full px-4 py-3 bg-white border-2 rounded-xl outline-none transition-all appearance-none cursor-pointer
    ${error ? "border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
      : `border-slate-200 ${current.ring} focus:ring-4 focus:ring-${current.color}-100`}
    ${hasValue ? "text-slate-800" : "text-slate-400"}`;

  const selectStyle = {
    fontFamily: "'Outfit', sans-serif",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%2364748b' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 1rem center",
    paddingRight: "2.5rem",
  };

  // ----- Success Screen -----
  if (submitted) {
    return (
      <div className="min-h-screen relative overflow-hidden" style={{ fontFamily: "'Outfit', sans-serif" }}>
        {/* Background atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-rose-50 to-amber-50" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-300 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-300 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: "1s" }} />

        <div className="relative max-w-2xl mx-auto px-4 py-12 sm:py-20">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white p-8 sm:p-12 text-center">
            {/* Animated check */}
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-2xl opacity-50 animate-pulse" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl">
                <CheckCircle2 size={56} className="text-white" strokeWidth={2.5} />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-3"
                style={{ fontFamily: "'Fraunces', serif" }}>
              Registration Complete!
            </h1>
            <p className="text-slate-600 text-lg mb-8">
              Welcome aboard, <span className="font-semibold text-slate-800">{data.fullName.split(" ")[0]}</span>. Your seat is reserved.
            </p>

            {/* Summary card */}
            <div className="text-left bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4 text-slate-700">
                <Sparkles size={18} className="text-amber-500" />
                <span className="text-sm font-semibold uppercase tracking-wider">Registration Summary</span>
              </div>
              <div className="space-y-3 text-sm">
                <SummaryRow icon={User} label="Candidate" value={data.fullName} />
                <SummaryRow icon={Mail} label="Email" value={data.email} />
                <SummaryRow icon={Phone} label="WhatsApp" value={`${data.countryCode} ${data.phone}`} />
                <SummaryRow icon={GraduationCap} label="Level" value={data.trainingLevel} />
                <SummaryRow icon={Award} label="Target Exams" value={data.targetExams.join(", ")} />
                <SummaryRow icon={Calendar} label="Exam Timeline" value={data.examWhen} />
              </div>
            </div>

            {/* Next steps */}
            <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-200 rounded-2xl p-5 mb-6 text-left">
              <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Star size={16} className="text-violet-600 fill-violet-600" /> What happens next
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2"><span className="text-violet-600 font-bold">1.</span> Payment details will be sent to your email and WhatsApp shortly.</li>
                <li className="flex gap-2"><span className="text-violet-600 font-bold">2.</span> Course fee: <span className="font-semibold">3,500 SAR</span> — invoice included automatically.</li>
                <li className="flex gap-2"><span className="text-violet-600 font-bold">3.</span> Once payment is confirmed, you'll receive course access within 24 hours.</li>
              </ul>
            </div>

            <button
              onClick={() => { setSubmitted(false); setStep(0); setData({ ...data, fullName: "", phone: "", email: "" }); }}
              className="text-sm text-slate-500 hover:text-slate-700 underline">
              Register another candidate
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            Neonatology MCQ Course © 2026 · Saudi · Emirati · Arab Board Preparation
          </p>
        </div>
      </div>
    );
  }

  // ----- Main Form -----
  return (
    <div className="min-h-screen relative" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Atmospheric background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 -z-10" />
      <div className={`fixed top-0 right-0 w-[500px] h-[500px] ${current.bgGlow} rounded-full blur-3xl opacity-10 transition-all duration-1000 -z-10`} />
      <div className={`fixed bottom-0 left-0 w-[500px] h-[500px] ${current.bgGlow} rounded-full blur-3xl opacity-10 transition-all duration-1000 -z-10`} />

      {/* Header */}
      <div className={`relative bg-gradient-to-br ${current.gradient} transition-all duration-700 overflow-hidden`}>
        {/* Decorative shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-10 left-1/3 w-3 h-3 bg-white/40 rounded-full" />
        <div className="absolute top-32 right-1/4 w-2 h-2 bg-white/40 rounded-full" />
        <div className="absolute bottom-10 right-1/3 w-2 h-2 bg-white/30 rounded-full" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
              <Baby size={22} className="text-white" />
            </div>
            <div className="text-white/90 text-xs uppercase tracking-[0.2em] font-medium">
              Board Exam Preparation
            </div>
          </div>
          <h1 className="text-white text-3xl sm:text-5xl font-bold leading-[1.05] mb-3"
              style={{ fontFamily: "'Fraunces', serif", fontVariationSettings: "'opsz' 144" }}>
            Neonatology<br />MCQ Course
          </h1>
          <p className="text-white/90 text-sm sm:text-base max-w-md leading-relaxed">
            For fellows preparing for the <strong className="text-white">Saudi</strong>, <strong className="text-white">Emirati</strong> & <strong className="text-white">Arab</strong> Neonatology Board Exams
          </p>

          {/* Fee badge */}
          <div className="mt-6 inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl px-5 py-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Trophy size={18} className="text-white" />
            </div>
            <div>
              <div className="text-white/70 text-[10px] uppercase tracking-wider">Course Fee</div>
              <div className="text-white font-bold text-lg leading-tight">3,500 SAR</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stepper */}
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-1 sm:gap-2">
            {sections.map((s, i) => {
              const SIcon = s.icon;
              const active = i === step;
              const done = i < step;
              return (
                <div key={i} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-1.5 flex-1">
                    <div className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all duration-500
                      ${active ? `bg-gradient-to-br ${s.gradient} shadow-lg scale-110`
                        : done ? "bg-emerald-500"
                        : "bg-slate-100"}`}>
                      {done ? (
                        <Check size={18} className="text-white" strokeWidth={3} />
                      ) : (
                        <SIcon size={active ? 20 : 18} className={active ? "text-white" : "text-slate-400"} />
                      )}
                    </div>
                    <div className={`text-[10px] sm:text-xs font-semibold text-center hidden sm:block transition
                      ${active ? "text-slate-800" : done ? "text-emerald-600" : "text-slate-400"}`}>
                      {s.title.split(" ")[0]}
                    </div>
                  </div>
                  {i < sections.length - 1 && (
                    <div className={`h-0.5 flex-1 rounded-full transition-all duration-500
                      ${done ? "bg-emerald-500" : "bg-slate-200"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Section header */}
          <div className={`relative p-6 sm:p-8 border-b border-slate-100`}>
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${current.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}>
                <ActiveIcon size={26} className="text-white" />
              </div>
              <div className="flex-1 pt-1">
                <div className={`inline-block ${current.chip} text-xs font-semibold uppercase tracking-wider rounded-full px-2.5 py-0.5 mb-1.5`}>
                  Step {step + 1} of {sections.length}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 leading-tight"
                    style={{ fontFamily: "'Fraunces', serif" }}>
                  {current.title}
                </h2>
                <p className="text-slate-500 text-sm mt-1">{current.subtitle}</p>
              </div>
            </div>
          </div>

          {/* Section body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* SECTION 1: PERSONAL */}
            {step === 0 && (
              <>
                <div>
                  <Label required icon={User}>Full Name (English)</Label>
                  <input
                    type="text"
                    value={data.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="Dr. Ahmed Mohammed Al-Sayed"
                    className={inputBaseClass(errors.fullName)}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                  <Err msg={errors.fullName} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label required icon={Mail}>Email Address</Label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="doctor@example.com"
                      className={inputBaseClass(errors.email)}
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    />
                    <Err msg={errors.email} />
                  </div>
                  <div>
                    <Label required icon={Phone}>WhatsApp Number</Label>
                    <div className="flex gap-2">
                      <select
                        value={data.countryCode}
                        onChange={(e) => update("countryCode", e.target.value)}
                        className={`px-3 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none transition-all cursor-pointer text-sm font-medium text-slate-700 ${current.ring} focus:ring-4 focus:ring-${current.color}-100`}
                        style={{ fontFamily: "'Outfit', sans-serif", maxWidth: "120px" }}
                      >
                        <option value="+966">🇸🇦 +966</option>
                        <option value="+971">🇦🇪 +971</option>
                        <option value="+965">🇰🇼 +965</option>
                        <option value="+974">🇶🇦 +974</option>
                        <option value="+973">🇧🇭 +973</option>
                        <option value="+968">🇴🇲 +968</option>
                        <option value="+20">🇪🇬 +20</option>
                        <option value="+962">🇯🇴 +962</option>
                        <option value="+964">🇮🇶 +964</option>
                        <option value="+967">🇾🇪 +967</option>
                        <option value="+249">🇸🇩 +249</option>
                        <option value="+961">🇱🇧 +961</option>
                        <option value="+963">🇸🇾 +963</option>
                        <option value="+970">🇵🇸 +970</option>
                        <option value="+212">🇲🇦 +212</option>
                        <option value="+216">🇹🇳 +216</option>
                        <option value="+213">🇩🇿 +213</option>
                        <option value="+218">🇱🇾 +218</option>
                        <option value="+92">🇵🇰 +92</option>
                        <option value="+91">🇮🇳 +91</option>
                        <option value="+90">🇹🇷 +90</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+1">🇺🇸 +1</option>
                      </select>
                      <input
                        type="tel"
                        value={data.phone}
                        onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))}
                        placeholder="501234567"
                        className={`flex-1 px-4 py-3 bg-white border-2 rounded-xl outline-none transition-all
                          ${errors.phone ? "border-rose-300 focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
                            : `border-slate-200 ${current.ring} focus:ring-4 focus:ring-${current.color}-100`}
                          text-slate-800 placeholder:text-slate-400`}
                      />
                    </div>
                    <Err msg={errors.phone} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label required icon={Globe}>Country of Residence</Label>
                    <select
                      value={data.country}
                      onChange={(e) => update("country", e.target.value)}
                      className={selectBaseClass(errors.country, data.country)}
                      style={selectStyle}
                    >
                      <option value="">Select country</option>
                      {["Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Bahrain", "Oman", "Egypt", "Jordan", "Iraq", "Yemen", "Sudan", "Other"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <Err msg={errors.country} />
                  </div>
                  <div>
                    <Label required icon={MapPin}>City</Label>
                    <input
                      type="text"
                      value={data.city}
                      onChange={(e) => update("city", e.target.value)}
                      placeholder="Riyadh, Dubai, Cairo..."
                      className={inputBaseClass(errors.city)}
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    />
                    <Err msg={errors.city} />
                  </div>
                </div>

                <div>
                  <Label required icon={Heart}>Nationality</Label>
                  <input
                    type="text"
                    value={data.nationality}
                    onChange={(e) => update("nationality", e.target.value)}
                    placeholder="Saudi, Emirati, Egyptian..."
                    className={inputBaseClass(errors.nationality)}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                  <Err msg={errors.nationality} />
                </div>
              </>
            )}

            {/* SECTION 2: TRAINING */}
            {step === 1 && (
              <>
                <div>
                  <Label required icon={GraduationCap}>Are you currently enrolled in a neonatology fellowship program?</Label>
                  <RadioCards
                    value={data.fellowshipStatus}
                    onChange={v => update("fellowshipStatus", v)}
                    options={["Yes", "No", "Planning to apply", "Completed fellowship"]}
                    error={errors.fellowshipStatus}
                  />
                  <Err msg={errors.fellowshipStatus} />
                </div>

                <div>
                  <Label required icon={Award}>Current level of training</Label>
                  <select
                    value={data.trainingLevel}
                    onChange={(e) => update("trainingLevel", e.target.value)}
                    className={selectBaseClass(errors.trainingLevel, data.trainingLevel)}
                    style={selectStyle}
                  >
                    <option value="">Select training level</option>
                    {["Neonatology Fellow – Year 1", "Neonatology Fellow – Year 2", "Neonatology Fellow – Year 3", "Specialist", "Senior Specialist", "Consultant", "Other"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  <Err msg={errors.trainingLevel} />
                </div>

                <div>
                  <Label required icon={Building2}>Training Program / Hospital</Label>
                  <input
                    type="text"
                    value={data.program}
                    onChange={(e) => update("program", e.target.value)}
                    placeholder="King Faisal Specialist Hospital..."
                    className={inputBaseClass(errors.program)}
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  />
                  <Err msg={errors.program} />
                </div>

                <div>
                  <Label required icon={Stethoscope}>NICU Experience</Label>
                  <select
                    value={data.nicuYears}
                    onChange={(e) => update("nicuYears", e.target.value)}
                    className={selectBaseClass(errors.nicuYears, data.nicuYears)}
                    style={selectStyle}
                  >
                    <option value="">Years of experience</option>
                    {["Less than 6 months", "6 – 12 months", "1 – 2 years", "3 – 5 years", "More than 5 years"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  <Err msg={errors.nicuYears} />
                </div>
              </>
            )}

            {/* SECTION 3: EXAM */}
            {step === 2 && (
              <>
                <div>
                  <Label required icon={Award}>Which exam are you preparing for?</Label>
                  <p className="text-xs text-slate-500 -mt-1 mb-3">You may select more than one</p>
                  <CheckboxCards
                    values={data.targetExams}
                    onToggle={v => toggleArr("targetExams", v)}
                    options={["Saudi Neonatology Board", "Saudi Pediatric Board", "Arab Board (Neonatology / Pediatrics)", "Emirati Board", "Other"]}
                  />
                  <Err msg={errors.targetExams} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <Label icon={Calendar}>Expected Exam Date</Label>
                    <input
                      type="date"
                      value={data.examDate}
                      onChange={(e) => update("examDate", e.target.value)}
                      className={inputBaseClass(false)}
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    />
                  </div>
                  <div>
                    <Label required icon={Calendar}>When are you sitting it?</Label>
                    <select
                      value={data.examWhen}
                      onChange={(e) => update("examWhen", e.target.value)}
                      className={selectBaseClass(errors.examWhen, data.examWhen)}
                      style={selectStyle}
                    >
                      <option value="">Select timeline</option>
                      {["Within 3 months", "Within 6 months", "Within 1 year", "More than 1 year", "Not sure yet"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <Err msg={errors.examWhen} />
                  </div>
                </div>

                <div>
                  <Label required icon={ClipboardCheck}>Have you attempted the exam before?</Label>
                  <RadioCards
                    value={data.attempted}
                    onChange={v => update("attempted", v)}
                    options={["Yes", "No"]}
                    error={errors.attempted}
                  />
                  <Err msg={errors.attempted} />
                </div>

                {data.attempted === "Yes" && (
                  <div className="animate-[fadeIn_0.4s_ease]">
                    <Label required icon={Award}>How many attempts?</Label>
                    <RadioCards
                      value={data.attempts}
                      onChange={v => update("attempts", v)}
                      options={["1 attempt", "2 attempts", "3 or more attempts"]}
                      error={errors.attempts}
                    />
                    <Err msg={errors.attempts} />
                  </div>
                )}
              </>
            )}

            {/* SECTION 4: DISCOVERY */}
            {step === 3 && (
              <>
                <div>
                  <Label required icon={Sparkles}>How did you hear about this course?</Label>
                  <RadioCards
                    value={data.heardAbout}
                    onChange={v => update("heardAbout", v)}
                    options={["WhatsApp group", "Telegram group", "Social media", "Friend / colleague", "Previous candidate", "Hospital announcement", "Instructor / organizer", "Other"]}
                    error={errors.heardAbout}
                  />
                  <Err msg={errors.heardAbout} />
                </div>

                <div>
                  <Label icon={Star}>What do you hope to gain? (optional)</Label>
                  <CheckboxCards
                    values={data.expectations}
                    onToggle={v => toggleArr("expectations", v)}
                    options={["High-yield MCQ practice", "Detailed explanations", "Exam-style timed practice", "Coverage of weak topics", "Updated guidelines", "Peer discussion"]}
                  />
                </div>

                <div>
                  <Label icon={MessageSquare}>Any additional comments? (optional)</Label>
                  <textarea
                    value={data.comments}
                    onChange={(e) => update("comments", e.target.value)}
                    placeholder="Share any expectations, special requests, or questions..."
                    rows={4}
                    className={`w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl outline-none transition-all
                      ${current.ring} focus:ring-4 focus:ring-${current.color}-100 text-slate-800 placeholder:text-slate-400 resize-none`}
                  />
                </div>

                {/* Terms */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5">
                  <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <ClipboardCheck size={16} className="text-amber-600" /> Terms & Agreements
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span><strong>Copyright:</strong> All course materials are for personal use only. Sharing or redistribution may result in access termination without refund.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600">•</span>
                      <span><strong>Refund Policy:</strong> Course fees are non-refundable once access has been granted. Refund requests prior to access are reviewed case-by-case.</span>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>

          {/* Navigation */}
          <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex items-center justify-between gap-3">
            <button
              onClick={prev}
              disabled={step === 0}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all
                ${step === 0
                  ? "opacity-0 pointer-events-none"
                  : "text-slate-600 hover:bg-slate-100"}`}>
              <ArrowLeft size={16} /> Back
            </button>

            {step < sections.length - 1 ? (
              <button
                onClick={next}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 ${current.btn}`}>
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed ${current.btn}`}>
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>Submit Registration <Send size={16} /></>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-500 mt-6">
          Your information is confidential and used solely for course coordination.
        </p>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function SummaryRow({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <Icon size={15} className="text-slate-400 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">{label}</div>
        <div className="text-slate-800 font-medium truncate">{value}</div>
      </div>
    </div>
  );
}
