import React, { useState, useEffect } from "react";
import { 
  Lock, Mail, Eye, EyeOff, User, Phone, Check, RefreshCw, 
  ArrowRight, ShieldCheck, PieChart, Download, FileText, 
  CreditCard, KeyRound, CheckCircle2, ChevronRight, LogOut, 
  Settings, UserCheck, Bell, TrendingUp, AlertTriangle, X 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ClientPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ClientPortal({ isOpen, onClose }: ClientPortalProps) {
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot" | "resetOTP" | "dashboard">("login");
  
  // Registration / Log-in Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [riskAppetite, setRiskAppetite] = useState("Balanced");
  
  // Alert logs / Error simulation state
  const [errorText, setErrorText] = useState("");
  const [successText, setSuccessText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // OTP Simulation
  const [otpCode, setOtpCode] = useState("");
  const [dispatchedOTP, setDispatchedOTP] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);

  // Active User Logged Session State
  const [currentUser, setCurrentUser] = useState({
    name: "Arvind Pasupathy",
    email: "connect@arvindpasupathy.com",
    phone: "+91 98765 43210",
    riskAppetite: "Aggressive Growth",
    portfolioValue: 34825000,
    cagr: 14.85,
    lastActive: "Today at " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  // Active Dashboard Sub-Tab
  const [activeDashTab, setActiveDashTab] = useState<"overview" | "performance" | "documents" | "settings">("overview");

  // Dynamic values based on simulated adjustments
  const [settingsFormData, setSettingsFormData] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    riskAppetite: currentUser.riskAppetite,
    newsletters: true,
    smsAlerts: false,
    twoFactor: true,
  });

  // Keep OTP timer countdown running if active
  useEffect(() => {
    let interval: any;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Trap scroll when full screen auth is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Clean state upon opening
  useEffect(() => {
    if (isOpen) {
      setErrorText("");
      setSuccessText("");
    }
  }, [isOpen]);

  // --- LOG IN HANDLER ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setSuccessText("");

    if (!email || !password) {
      setErrorText("Please fill in all requested fields.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Validate credentials against mock user (accepts guest bypass too)
      if (email.toLowerCase() === "guest@client.com" || (email && password.length >= 6)) {
        // Set dynamic simulated user name if they register
        if (email.toLowerCase() !== "guest@client.com" && name) {
          setCurrentUser(prev => ({
            ...prev,
            name: name,
            email: email,
            phone: phone || "+91 95555 12345",
            riskAppetite: riskAppetite,
          }));
        } else if (email.toLowerCase() === "guest@client.com") {
          setCurrentUser(prev => ({
            ...prev,
            name: "Premium Investor (Guest)",
            email: "guest@client.com",
            phone: "+91 99999 88888",
            riskAppetite: "Aggressive Wealth Growth",
            portfolioValue: 47250000,
            cagr: 15.42,
          }));
        }
        
        setAuthMode("dashboard");
        setSuccessText("Authentication verified. Loading secure portal...");
      } else {
        setErrorText("Incorrect credentials. Password must be at least 6 characters.");
      }
    }, 1200);
  };

  // --- SIGN UP HANDLER ---
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setSuccessText("");

    if (!name || !email || !password) {
      setErrorText("Name, email and password are required.");
      return;
    }

    if (password.length < 6) {
      setErrorText("Security standard: Password must exceed 6 characters.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Automatically navigate to login page with prefilled success trigger
      setSuccessText("Secure account client profile created successfully! Please log-in.");
      setAuthMode("login");
    }, 1400);
  };

  // --- PASSWORD RESET DESPATCH ---
  const handleForgotOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setSuccessText("");

    if (!email) {
      setErrorText("Please define a registered email address.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
      setDispatchedOTP(generatedCode);
      setOtpCode("");
      setOtpTimer(60);
      setAuthMode("resetOTP");
      setSuccessText(`OTP authentication token dispatched! Check simulated logs inside the console.`);
      // Log for easier user testing/bypass
      console.log(`[CLIENT-PORTAL-OTP] Your secure OTP Reset Token is: ${generatedCode}`);
    }, 1200);
  };

  // --- SECURE OTP VERIFICATION ---
  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");
    setSuccessText("");

    if (otpCode !== dispatchedOTP) {
      setErrorText("Invalid OTP authentication code. Please check console logs.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessText("Identity validated! Please draft your new master password.");
      setAuthMode("login");
      setPassword("");
    }, 1000);
  };

  // --- UPDATE PROFILE SETTINGS ---
  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessText("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentUser(prev => ({
        ...prev,
        name: settingsFormData.name,
        email: settingsFormData.email,
        phone: settingsFormData.phone,
        riskAppetite: settingsFormData.riskAppetite,
      }));
      setSuccessText("Secure client configuration saved successfully.");
    }, 1000);
  };

  // --- DYNAMIC GUEST BYPASS ---
  const triggerGuestBypass = () => {
    setEmail("guest@client.com");
    setPassword("guestpassword123");
    setName("Premium Investor (Guest)");
    setPhone("+91 99999 88888");
    setRiskAppetite("Aggressive Wealth Growth");
    
    // Simulate immediate smooth login
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentUser({
        name: "Premium Investor (Guest)",
        email: "guest@client.com",
        phone: "+91 99999 88888",
        riskAppetite: "Aggressive Wealth Growth",
        portfolioValue: 47250000,
        cagr: 15.42,
        lastActive: "Authorized Just Now",
      });
      setAuthMode("dashboard");
    }, 800);
  };

  // --- STATEMENT BLOB DOWNLOAD SIMULATION ---
  const triggerDownload = (fileName: string, fileDesc: string) => {
    // Generate secure randomized base64 string to simulate encrypted banking document
    const simulatedHeader = `--- SECURE FIDUCIARY PRIVATE CLOUD AUDIT ---\nCLIENT: ${currentUser.name}\nDOCUMENT: ${fileDesc}\nDATE: ${new Date().toLocaleDateString()}\nADVISOR REF: AP-FP-2026-NISM\n\n`;
    const simulatedCerts = `Verification Hash: SHA256-${Math.random().toString(36).substring(2, 15).toUpperCase()}\nDigital signature verified through lock keys. Fiduciary duty binding contract on files.\n`;
    const fullBody = simulatedHeader + simulatedCerts + `\nAsset value logs aggregated live on systems. This download is fully functional in user local context.`;

    const blob = new Blob([fullBody], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${fileName.toLowerCase().replace(/\s+/g, "_")}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Alert feedback
    alert(`File Securely Dispatched: ${fileName}.txt holds high-fidelity simulated wealth audit keys configured under compliance standards.`);
  };

  // Currency helper localized
  const formatValue = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      {/* Container Area */}
      <div className="bg-white dark:bg-[#081a33] w-full max-w-5xl rounded-3xl border border-slate-200 dark:border-gold-main/20 shadow-2xl relative overflow-hidden text-navy-deep dark:text-slate-100 flex flex-col md:flex-row h-full max-h-[85vh] min-h-[600px]">
        
        {/* Close Button Trigger top-right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 dark:bg-[#0A2342] hover:bg-slate-200 dark:hover:bg-gold-main/20 text-navy-mid hover:text-navy-deep dark:text-slate-300 dark:hover:text-gold-main transition-colors cursor-pointer"
          aria-label="Secure close portal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Informational Sidebar/Panel (Visual branding background) */}
        <div className="w-full md:w-[35%] bg-[#0A2342] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 bg-gradient-to-b from-[#0A2342] to-[#041224] relative text-white">
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
            {/* Candlestick vectors */}
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="80" width="8" height="60" fill="#D4AF37" />
              <line x1="24" y1="60" x2="24" y2="160" stroke="#D4AF37" strokeWidth="2" />
              <rect x="60" y="150" width="8" height="40" fill="#EF4444" />
              <line x1="64" y1="130" x2="64" y2="210" stroke="#EF4444" strokeWidth="2" />
              <rect x="100" y="50" width="8" height="80" fill="#D4AF37" />
              <line x1="104" y1="30" x2="104" y2="150" stroke="#D4AF37" strokeWidth="2" />
            </svg>
          </div>

          <div className="space-y-6 relative z-10">
            <div className="inline-block px-2.5 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] font-bold uppercase tracking-widest rounded-full">
              Fiduciary Private Vault
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight">ARVIND <span className="text-[#D4AF37]">PASUPATHY</span></h2>
              <p className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-medium">Wealth Advisory & Planning</p>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Welcome to your dedicated client workspace secure terminal. Review quarterly tax optimization matrices, download audited returns reports, and evaluate asset allocation targets live.
            </p>
          </div>

          <div className="pt-8 relative z-10 space-y-4">
            <div className="flex items-center space-x-3 text-xxs tracking-wider font-semibold opacity-75">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>AES-256 END-TO-END SECURE</span>
            </div>
            <div className="text-[9px] text-slate-400 leading-none">
              Certified compliant under SEBI Portfolio guidelines. Multi-factor validated sessions.
            </div>
          </div>
        </div>

        {/* Right Active Dynamic Window Panel */}
        <div className="flex-1 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto bg-slate-50 dark:bg-[#081a33]">
          
          <AnimatePresence mode="wait">
            
            {/* LOGIN WINDOW */}
            {authMode === "login" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-navy-deep dark:text-white tracking-tight">Secure Access Terminal</h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Please authorize your credentials to synchronize dashboard metrics.</p>
                </div>

                {errorText && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl text-xs flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                {successText && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-3.5 rounded-xl text-xs flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{successText}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1.5">Registered Email</label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        placeholder="arvind.invest@hni.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300">Password</label>
                      <button 
                        type="button" 
                        onClick={() => setAuthMode("forgot")}
                        className="text-xxs text-gold-main font-semibold hover:underline cursor-pointer"
                      >
                        Reset Password
                      </button>
                    </div>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full pl-9 pr-10 py-2.5 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-navy-mid/50 dark:text-slate-400 hover:text-gold-main cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep hover:bg-navy-mid dark:hover:bg-[#f3d05e] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Verifying credentials...</span>
                      </>
                    ) : (
                      <>
                        <span>Open Secure Dashboard</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Simulated Easy Bypass for instant client review */}
                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-navy-mid/60 dark:text-slate-400">Testing this portal sandbox?</span>
                    <button 
                      onClick={triggerGuestBypass}
                      className="ml-2 text-gold-main font-bold hover:underline cursor-pointer"
                    >
                      Bypass as Guest Investor →
                    </button>
                  </div>
                  <button
                    onClick={() => setAuthMode("signup")}
                    className="text-navy-mid hover:text-navy-deep dark:text-slate-300 dark:hover:text-gold-main font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Register New Account</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* SIGN UP REGISTRATION */}
            {authMode === "signup" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-navy-deep dark:text-white tracking-tight">Register Simulated HNI Profile</h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Setup your specific risk preferences for advisory returns mapping.</p>
                </div>

                {errorText && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl text-xs flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Owner Name</label>
                      <div className="relative rounded-lg shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          required
                          placeholder="Arvind Pasupathy"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="block w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Phone Coordinate</label>
                      <div className="relative rounded-lg shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="block w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Email Coordinates</label>
                      <div className="relative rounded-lg shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          required
                          placeholder="investor@wealth.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="block w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Appetite Target Objective</label>
                      <select
                        value={riskAppetite}
                        onChange={(e) => setRiskAppetite(e.target.value)}
                        className="block w-full px-3 py-2 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main text-navy-deep dark:text-slate-200"
                      >
                        <option value="Conservative Income">Conservative Defensive Income (Fixed Yield)</option>
                        <option value="Balanced Wealth">Balanced Core Allocation (Mutual Funds / Debt)</option>
                        <option value="Aggressive Growth">Aggressive Growth Portfolio (Alpha Sectoral Equities)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Draft Password</label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type="password"
                        required
                        placeholder="Min 6 characters required"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep hover:bg-navy-mid dark:hover:bg-[#f3d05e] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Compiling Security profile...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Profile Registration</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 text-center">
                  <button
                    onClick={() => setAuthMode("login")}
                    className="text-xs text-navy-mid hover:text-navy-deep dark:text-slate-300 dark:hover:text-gold-main font-bold cursor-pointer"
                  >
                    ← Back to Secure Portal credentials portal
                  </button>
                </div>
              </motion.div>
            )}

            {/* FORGOT PASSWORD FORM */}
            {authMode === "forgot" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-navy-deep dark:text-white tracking-tight">Fiduciary OTP Dispatch</h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">We will send a high security simulated authentication token to your screen console.</p>
                </div>

                {errorText && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl text-xs flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                <form onSubmit={handleForgotOTP} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1.5">Your Account Registered Email</label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        placeholder="investor@hni.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep hover:bg-navy-mid dark:hover:bg-[#f3d05e] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Dispatch OTP Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 text-center">
                  <button
                    onClick={() => setAuthMode("login")}
                    className="text-xs text-navy-mid hover:text-navy-deep dark:text-slate-300 dark:hover:text-gold-main font-bold cursor-pointer"
                  >
                    ← Back to Security Authorization
                  </button>
                </div>
              </motion.div>
            )}

            {/* RESET OTP ENTER WINDOW */}
            {authMode === "resetOTP" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-navy-deep dark:text-white tracking-tight">Fiduciary OTP Verification</h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Please insert the single-use 6-digit key from your log list.</p>
                </div>

                {errorText && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3.5 rounded-xl text-xs flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorText}</span>
                  </div>
                )}

                {successText && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-3.5 rounded-xl text-xs">
                    <div className="font-bold mb-1">{successText}</div>
                    <div className="font-mono text-[11px] bg-slate-900 text-gold-main p-2 rounded border border-gold-main/20 select-all">
                      Console Simulated Dispatch Key: <span className="font-bold underline">{dispatchedOTP}</span> (Click to use)
                    </div>
                  </div>
                )}

                <form onSubmit={handleVerifyOTP} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1.5">6-Digit Verification Code</label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/50 dark:text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        placeholder="e.g. 542910"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        className="block w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-gold-main tracking-widest font-bold font-mono text-center"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep hover:bg-navy-mid dark:hover:bg-[#f3d05e] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer"
                  >
                    <span>Validate Authentication Identity</span>
                  </button>
                </form>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex justify-between items-center text-xs">
                  <button
                    onClick={() => setAuthMode("login")}
                    className="text-navy-mid hover:text-navy-deep dark:text-slate-300 dark:hover:text-gold-main font-semibold cursor-pointer"
                  >
                    ← Back to Authorization
                  </button>
                  <span className="text-navy-mid/50 dark:text-slate-500">
                    OTP Resend in: <span className="font-bold">{otpTimer}s</span>
                  </span>
                </div>
              </motion.div>
            )}

            {/* HIGH FIDELITY SECURE PORTAL USER DASHBOARD */}
            {authMode === "dashboard" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 w-full flex flex-col h-full overflow-hidden"
              >
                {/* Welcome Head & Logging Info */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-navy-deep dark:text-white flex items-center space-x-2">
                      <UserCheck className="w-5.5 h-5.5 text-gold-main" />
                      <span>Fiduciary Workspace: {currentUser.name}</span>
                    </h3>
                    <p className="text-xxs text-navy-mid/60 dark:text-slate-400 mt-0.5">Logged: {currentUser.lastActive} | NISM Compliance Active</p>
                  </div>

                  {/* Settings / Logout Control buttons */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        setAuthMode("login");
                        setSuccessText("Secure active session terminated successfully.");
                      }}
                      className="px-3 py-1.5 bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-red-500 text-xs font-semibold rounded-lg flex items-center space-x-1 transition-all cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Logout</span>
                    </button>
                  </div>
                </div>

                {/* Dashboard Tabs Row */}
                <div className="flex space-x-1.5 p-1 bg-slate-200/60 dark:bg-[#0A2342]/60 rounded-xl max-w-lg">
                  <button
                    onClick={() => setActiveDashTab("overview")}
                    className={`flex-1 text-center py-2 px-3 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeDashTab === "overview"
                        ? "bg-white dark:bg-gold-main text-navy-deep dark:text-navy-deep shadow"
                        : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveDashTab("performance")}
                    className={`flex-1 text-center py-2 px-3 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeDashTab === "performance"
                        ? "bg-white dark:bg-gold-main text-navy-deep dark:text-navy-deep shadow"
                        : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white"
                    }`}
                  >
                    Reports
                  </button>
                  <button
                    onClick={() => setActiveDashTab("documents")}
                    className={`flex-1 text-center py-2 px-3 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeDashTab === "documents"
                        ? "bg-white dark:bg-gold-main text-navy-deep dark:text-navy-deep shadow"
                        : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white"
                    }`}
                  >
                    Files ({3})
                  </button>
                  <button
                    onClick={() => setActiveDashTab("settings")}
                    className={`flex-1 text-center py-2 px-3 rounded-lg text-xxs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeDashTab === "settings"
                        ? "bg-white dark:bg-gold-main text-navy-deep dark:text-navy-deep shadow"
                        : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white"
                    }`}
                  >
                    Settings
                  </button>
                </div>

                {/* SUB TAB VIEWPORT PANEL */}
                <div className="flex-1 overflow-y-auto pr-1">

                  {/* OVERVIEW SUB-TAB */}
                  {activeDashTab === "overview" && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {/* Metric widgets row */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-4 rounded-xl shadow-sm">
                          <span className="text-3xs font-bold uppercase tracking-wider text-navy-mid/50 dark:text-slate-400 block mb-1">Total Assets value</span>
                          <span className="text-xl sm:text-2.5xl font-semibold tracking-tight font-mono text-navy-deep dark:text-gold-main block">{formatValue(currentUser.portfolioValue)}</span>
                          <span className="text-[10px] text-emerald-500 font-bold mt-1 inline-flex items-center gap-1">
                            <TrendingUp className="w-3.5 h-3.5" /> +12.4% (Q1 2026)
                          </span>
                        </div>
                        
                        <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-4 rounded-xl shadow-sm">
                          <span className="text-3xs font-bold uppercase tracking-wider text-navy-mid/50 dark:text-slate-400 block mb-1">Net Portfolio Annualized Yield</span>
                          <span className="text-xl sm:text-2.5xl font-semibold tracking-tight font-mono text-navy-deep dark:text-emerald-400 block">{currentUser.cagr.toFixed(2)}% CAGR</span>
                          <span className="text-[10px] text-navy-mid/60 dark:text-slate-400 mt-1 block">Outperforming Nifty 50 Index</span>
                        </div>

                        <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-4 rounded-xl shadow-sm">
                          <span className="text-3xs font-bold uppercase tracking-wider text-navy-mid/50 dark:text-slate-400 block mb-1">Assigned Appetite</span>
                          <span className="text-md sm:text-lg font-bold tracking-tight text-[#D4AF37] block mt-1">{currentUser.riskAppetite}</span>
                          <span className="text-[10px] text-navy-mid/60 dark:text-slate-400 mt-1 block">Active strategy balancing risk exposure</span>
                        </div>
                      </div>

                      {/* Allocation diagram / details */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                        <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-5 rounded-xl shadow-sm">
                          <h4 className="text-xs font-bold uppercase tracking-wider mb-4 border-l-2 border-gold-main pl-2">Asset Class Exposure</h4>
                          <div className="space-y-3 font-semibold text-xs">
                            <div className="space-y-1">
                              <div className="flex justify-between text-navy-deep dark:text-slate-300">
                                <span>Equity Exposure (Mutual Funds / Direct stocks)</span>
                                <span className="font-mono">55%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-gold-main" style={{ width: "55%" }}></div>
                              </div>
                            </div>
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-navy-deep dark:text-slate-300">
                                <span>Fixed Income Instruments & Debt Bonds</span>
                                <span className="font-mono">25%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-400" style={{ width: "25%" }}></div>
                              </div>
                            </div>
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-navy-deep dark:text-slate-300">
                                <span>Sovereign Gold Bonds & Precious Commodities</span>
                                <span className="font-mono">12%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500" style={{ width: "12%" }}></div>
                              </div>
                            </div>
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-navy-deep dark:text-slate-300">
                                <span>Alternative Cash reserves & Liquid deposits</span>
                                <span className="font-mono">8%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-sky-400" style={{ width: "8%" }}></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Advisor notification bulletin panel */}
                        <div className="bg-gold-main/10 border border-gold-main/20 p-5 rounded-xl text-xs space-y-3 relative overflow-hidden">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-navy-deep dark:text-white flex items-center space-x-1.5">
                            <Bell className="w-4.5 h-4.5 text-gold-main shrink-0" />
                            <span>Arvind's Private Fiduciary Briefing</span>
                          </h4>
                          <p className="leading-relaxed text-navy-mid/80 dark:text-slate-300">
                            "Hello! We are executing a selective indexation rebalancing target on Indian liquid sovereign structures this week. This is designed to shield capital gains exposure against upcoming fiscal brackets. Your core capital CAGR is safely compounding on track. All documents are finalized – download them to review balance allocations."
                          </p>
                          <div className="pt-2 flex justify-between items-center text-3xs font-semibold uppercase tracking-wider text-navy-mid/60 dark:text-slate-400 border-t border-gold-main/20">
                            <span>Authorised: Arvind Pasupathy CFP</span>
                            <span>Licence: NISM-IV CERTIFIED</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* PERFORMANCE DIAGRAMS SUB-TAB */}
                  {activeDashTab === "performance" && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-5 rounded-xl shadow-sm">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-4 border-l-2 border-gold-main pl-2">Quarterly CAGR Performance Index</h4>
                        {/* Interactive dynamic chart simulation utilizing SVG */}
                        <div className="h-44 flex items-end justify-between border-b border-l border-slate-200 dark:border-slate-800 p-3 relative bg-slate-50 dark:bg-[#081a33]/50 rounded-lg">
                          {/* Guideline wires */}
                          <div className="absolute left-0 right-0 top-1/4 border-t border-slate-200/50 dark:border-slate-800/50"></div>
                          <div className="absolute left-0 right-0 top-2/4 border-t border-slate-200/50 dark:border-slate-800/50"></div>
                          <div className="absolute left-0 right-0 top-3/4 border-t border-slate-200/50 dark:border-slate-800/50"></div>
                          
                          {/* Active columns */}
                          {[14.2, 14.8, 13.9, 15.1, 14.85].map((rate, i) => {
                            const months = ["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "Q1 2026 (Live)"];
                            const percent = (rate / 18) * 100;
                            return (
                              <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end cursor-default z-10">
                                <div className="absolute bottom-full mb-1 text-3xs font-bold bg-[#0A2342] text-gold-main px-1.5 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                  {rate}% Annualized
                                </div>
                                <div className="w-[45%] bg-gradient-to-t from-[#D4AF37]/50 to-gold-main rounded-t-sm transition-all group-hover:scale-y-[1.03]" style={{ height: `${percent}%` }}></div>
                                <span className="text-[10px] font-semibold text-navy-mid/60 dark:text-slate-400 mt-2">{months[i]}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Dynamic sector breakdown */}
                      <div className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 p-5 rounded-xl shadow-sm">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-4 border-l-2 border-gold-main pl-2">Top Sector Holdings allocation</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium dark:text-slate-300">
                          <div className="p-3 bg-slate-50 dark:bg-[#081a33]/50 rounded-lg flex justify-between items-center">
                            <span>BFSI (Financials & Banking)</span>
                            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">28.4%</span>
                          </div>
                          <div className="p-3 bg-slate-50 dark:bg-[#081a33]/50 rounded-lg flex justify-between items-center">
                            <span>IT Consulting & Digital services</span>
                            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold font-mono">19.1%</span>
                          </div>
                          <div className="p-3 bg-slate-50 dark:bg-[#081a33]/50 rounded-lg flex justify-between items-center">
                            <span>Pharma & Healthcare sectors</span>
                            <span className="font-mono dark:text-emerald-400 font-bold font-mono">14.6%</span>
                          </div>
                          <div className="p-3 bg-slate-50 dark:bg-[#081a33]/50 rounded-lg flex justify-between items-center">
                            <span>Sovereign sovereign bonds index</span>
                            <span className="font-mono text-gold-main font-bold font-mono">37.9%</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* DOCUMENTS DYNAMIC PORTAL DOWNLOAD */}
                  {activeDashTab === "documents" && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#0A2342]/10 border border-gold-main/20 p-4 rounded-xl text-xs text-navy-mid dark:text-slate-300">
                        <span className="font-bold text-navy-deep dark:text-white block mb-0.5">Encrypting digital signature keys: Active</span>
                        Clicking audit links launches automatic dynamic synthesis generation of your text-based statement profiles, formatted ready to read. Validate your assets immediately.
                      </div>

                      <div className="space-y-3">
                        <div className="p-4 bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 rounded-xl flex items-center justify-between shadow-sm group hover:border-gold-main/30 transition-all">
                          <div className="flex items-center space-x-3">
                            <div className="p-2.5 rounded bg-amber-500/10 text-amber-500">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div>
                              <h5 className="text-xs font-bold font-sans">Q1 2026 Sovereign Assets Balance & Audit Sheet</h5>
                              <p className="text-[10px] text-navy-mid/60 dark:text-slate-400">PDF Document • 2.4 MB • Generated June 2026</p>
                            </div>
                          </div>
                          <button
                            onClick={() => triggerDownload("Q1_2026_Sovereign_Assets_Audit", "Q1 2026 Wealth Balance & Private Audit Sheet")}
                            className="p-2 bg-slate-100 dark:bg-[#081a33] hover:bg-gold-main text-navy-deep dark:text-slate-300 dark:hover:text-navy-deep rounded-lg transition-colors cursor-pointer"
                            title="Download document statement"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="p-4 bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 rounded-xl flex items-center justify-between shadow-sm group hover:border-gold-main/30 transition-all">
                          <div className="flex items-center space-x-3">
                            <div className="p-2.5 rounded bg-amber-500/10 text-amber-500">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div>
                              <h5 className="text-xs font-bold font-sans">FY 2025-26 Comprehensive Tax Harvesting and Audit</h5>
                              <p className="text-[10px] text-navy-mid/60 dark:text-slate-400">PDF Document • 1.1 MB • Generated April 2026</p>
                            </div>
                          </div>
                          <button
                            onClick={() => triggerDownload("Tax_Harvesting_Audit_2025_26", "FY 2025-26 Comprehensive Tax Harvesting")}
                            className="p-2 bg-slate-100 dark:bg-[#081a33] hover:bg-gold-main text-navy-deep dark:text-slate-300 dark:hover:text-navy-deep rounded-lg transition-colors cursor-pointer"
                            title="Download document statement"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="p-4 bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/10 rounded-xl flex items-center justify-between shadow-sm group hover:border-gold-main/30 transition-all">
                          <div className="flex items-center space-x-3">
                            <div className="p-2.5 rounded bg-amber-500/10 text-amber-500">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div>
                              <h5 className="text-xs font-bold font-sans">Strategic Sovereign Bond Dividend Rebalance targets</h5>
                              <p className="text-[10px] text-navy-mid/60 dark:text-slate-400">PDF Document • 830 KB • Generated May 2026</p>
                            </div>
                          </div>
                          <button
                            onClick={() => triggerDownload("Strategic_Sovereign_Dividend_Rebalance", "Sovereign Bond Allocation yield sheet")}
                            className="p-2 bg-slate-100 dark:bg-[#081a33] hover:bg-gold-main text-navy-deep dark:text-slate-300 dark:hover:text-navy-deep rounded-lg transition-colors cursor-pointer"
                            title="Download document statement"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* SETTINGS AND PROFILE CONFIG */}
                  {activeDashTab === "settings" && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {successText && (
                        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 p-3 rounded-lg text-xs flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{successText}</span>
                        </div>
                      )}

                      <form onSubmit={handleUpdateSettings} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Owner Name</label>
                            <input
                              type="text"
                              value={settingsFormData.name}
                              onChange={(e) => setSettingsFormData({...settingsFormData, name: e.target.value})}
                              className="block w-full px-3 py-2 text-sm bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 rounded-lg text-navy-deep dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gold-main"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Phone Coordinate</label>
                            <input
                              type="text"
                              value={settingsFormData.phone}
                              onChange={(e) => setSettingsFormData({...settingsFormData, phone: e.target.value})}
                              className="block w-full px-3 py-2 text-sm bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 rounded-lg text-navy-deep dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gold-main"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Private Email</label>
                            <input
                              type="email"
                              value={settingsFormData.email}
                              onChange={(e) => setSettingsFormData({...settingsFormData, email: e.target.value})}
                              className="block w-full px-3 py-2 text-sm bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 rounded-lg text-navy-deep dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gold-main"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-navy-mid/80 dark:text-slate-300 mb-1">Appetite targets</label>
                            <select
                              value={settingsFormData.riskAppetite}
                              onChange={(e) => setSettingsFormData({...settingsFormData, riskAppetite: e.target.value})}
                              className="block w-full px-3 py-2 text-sm bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-slate-800 rounded-lg text-navy-deep dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gold-main"
                            >
                              <option value="Conservative Defensive Income">Conservative Defensive Income (Fixed Yield)</option>
                              <option value="Balanced Wealth">Balanced Core Allocation (Mutual Funds / Debt)</option>
                              <option value="Aggressive Growth">Aggressive Growth Portfolio (Alpha Sectoral Equities)</option>
                            </select>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-100 dark:bg-[#0A2342] rounded-xl space-y-3.5">
                          <h5 className="text-[10px] font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-1.5 flex items-center space-x-1.5 leading-none">
                            <Bell className="w-3.5 h-3.5 text-gold-main shrink-0" />
                            <span>Security alerts & dispatch switches</span>
                          </h5>
                          
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <div>
                              <span>Weekly investment newsletters dispatch</span>
                              <p className="text-[9px] text-navy-mid/50 dark:text-slate-400 font-normal">Stay synchronized on market trends and safe indexation targets.</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={settingsFormData.newsletters}
                              onChange={(e) => setSettingsFormData({...settingsFormData, newsletters: e.target.checked})}
                              className="w-4 h-4 text-gold-main border-slate-200 dark:border-slate-800 rounded accent-gold-main cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-slate-200/50 dark:border-slate-800/40">
                            <div>
                              <span>SMS rebalancing urgent alerts</span>
                              <p className="text-[9px] text-navy-mid/50 dark:text-slate-400 font-normal">Immediate direct notifications when sector caps re-allocate.</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={settingsFormData.smsAlerts}
                              onChange={(e) => setSettingsFormData({...settingsFormData, smsAlerts: e.target.checked})}
                              className="w-4 h-4 text-gold-main border-slate-200 dark:border-slate-800 rounded accent-gold-main cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-slate-200/50 dark:border-slate-800/40">
                            <div>
                              <span>Deploy AES-256 MultiFactor session checks</span>
                              <p className="text-[9px] text-navy-mid/50 dark:text-slate-400 font-normal">Aggressively guard file downloads with mandatory passcode re-evaluation.</p>
                            </div>
                            <input
                              type="checkbox"
                              checked={settingsFormData.twoFactor}
                              onChange={(e) => setSettingsFormData({...settingsFormData, twoFactor: e.target.checked})}
                              className="w-4 h-4 text-gold-main border-slate-200 dark:border-slate-800 rounded accent-gold-main cursor-pointer"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-5 py-2.5 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep hover:bg-navy-mid dark:hover:bg-[#f3d05e] font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
                        >
                          {isSubmitting ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>Saving configurations...</span>
                            </>
                          ) : (
                            <>
                              <span>Save client workspace profile</span>
                            </>
                          )}
                        </button>
                      </form>
                    </motion.div>
                  )}

                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
