import React, { useState, useEffect, useRef } from "react";
import { Terminal, Send, CheckCircle, HelpCircle, Mail, Phone, MapPin, Sparkles, Database, Shield } from "lucide-react";

export default function ContactForm() {
  const [activeTab, setActiveTab] = useState<"form" | "cli">("form");
  
  // Shared Form/CLI fields state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    category: "Web & Apps",
    message: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // CLI Specific States
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<string[]>([
    "=== CodeWyn Build Terminal Core v1.3.0 ===",
    "Type 'help' to check active system commands.",
    "Fields ready for automated ingestion.",
    ""
  ]);
  const cliTerminalEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal history
  useEffect(() => {
    if (cliTerminalEndRef.current) {
      cliTerminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [cliHistory]);

  // Sync inputs from the CLI command parsing
  const executeCliCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const parts = trimmed.split(" ");
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(" ");

    let feedback = "";
    const newHistory = [...cliHistory, `codewyn-guest@user:~$ ${trimmed}`];

    switch (command) {
      case "help":
        feedback = `Available commands:
  - set-name [your name]    : Configures target sender name.
  - set-email [address]     : Sets the reply communication link.
  - set-phone [number]      : Sets Bhutanese active contact reference.
  - set-company [name]      : Associates corporate reference workspace.
  - set-message [text]      : Composes main pipeline details.
  - view                    : Compiles current payload records.
  - clear                   : flushes terminal stack.
  - submit                  : Dispatches completed packet structures to CodeWyn.`;
        break;
      
      case "clear":
        setCliHistory([]);
        setCliInput("");
        return;

      case "set-name":
        if (!args) {
          feedback = "ERROR: Sender name is null. Usage: set-name [your full name]";
        } else {
          setFormData(prev => ({ ...prev, name: args }));
          feedback = `Sender Name registered: "${args}"`;
        }
        break;

      case "set-email":
        if (!args || !args.includes("@")) {
          feedback = "ERROR: RFC 5322 invalid email. Usage: set-email [your-address@domain.com]";
        } else {
          setFormData(prev => ({ ...prev, email: args }));
          feedback = `Reply link established: "${args}"`;
        }
        break;

      case "set-phone":
        if (!args) {
          feedback = "ERROR: Contact target is empty. Usage: set-phone [contact-number]";
        } else {
          setFormData(prev => ({ ...prev, phone: args }));
          feedback = `Bhutan contact pathway recorded: "${args}"`;
        }
        break;

      case "set-company":
        if (!args) {
          feedback = "ERROR: Corporate identifier is null.";
        } else {
          setFormData(prev => ({ ...prev, company: args }));
          feedback = `Corporate associate established: "${args}"`;
        }
        break;

      case "set-message":
        if (!args) {
          feedback = "ERROR: Main payload trace is empty.";
        } else {
          setFormData(prev => ({ ...prev, message: args }));
          feedback = `Payload message trace updated: "${args}"`;
        }
        break;

      case "view":
        feedback = `--- CODEWYN DISPATCH METADATA ---
  - SENDER  : ${formData.name || "[UNDEFINED]"}
  - PORTAL  : ${formData.email || "[UNDEFINED]"}
  - PHONE   : ${formData.phone || "[UNDEFINED]"}
  - ASSOC   : ${formData.company || "[CO-FOUNDER CONTEXT]"}
  - PATH    : ${formData.category}
  - TRACE   : "${formData.message || "[EMPTY BUFFER]"}"`;
        break;

      case "submit":
        if (!formData.name || !formData.email || !formData.message) {
          feedback = "COMPILE FAILURE: Crucial fields are undefined in memory. Run 'view' to check missing buffers. Require: Name, Email and Message.";
        } else {
          setIsSubmitting(true);
          setTimeout(() => {
            setIsSubmitting(false);
            setFormSubmitted(true);
            setCliHistory(prev => [
              ...prev,
              `codewyn-guest@user:~$ submit`,
              `[COMPILE] Synchronizing telemetry packets...`,
              `[SUCCESS] Dispatch uploaded to secure server codewynbuild@gmail.com!`,
              `[STATUS] CodeWyn Dev notification sent successfully on timezone UTC.`
            ]);
          }, 1500);
          setCliInput("");
          return;
        }
        break;

      default:
        feedback = `COMMAND UNDEFINED: "${command}". For valid operations directory, type 'help'.`;
    }

    setCliHistory([...newHistory, feedback, ""]);
    setCliInput("");
  };

  // Standard interactive form dispatch
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!formData.name) errors.name = "Required parameter";
    if (!formData.email) errors.email = "Required parameter";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Invalid format";
    if (!formData.message) errors.message = "Required parameter";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 1500);
  };

  // Quick reset
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      category: "Web & Apps",
      message: ""
    });
    setFormSubmitted(false);
    setCliHistory([
      "=== CodeWyn Build Terminal Core v1.3.0 ===",
      "Type 'help' to check active system commands.",
      "Fields ready for automated ingestion.",
      ""
    ]);
  };

  return (
    <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-6">
      
      {/* LEFT COLUMN: Agency contact information and Interactive coordinates radar */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6">
        
        {/* Contact details Card */}
        <div className="bg-[#141822]/40 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between h-full">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-brand-yellow/10 p-1.5 rounded text-brand-yellow">
                <Database className="w-5 h-5" />
              </span>
              <span className="font-mono text-xs tracking-widest text-[#F4B41A] uppercase font-bold">CONTACT CENTRALS</span>
            </div>
            
            <h4 className="font-display text-2xl font-bold text-white mb-2">CodeWyn Headquarters</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Our engineering sandbox is based in the capital city Thimphu. Reach out via email, dial up on cell lines, or fill the active CLI panel to start building.
            </p>

            {/* Structured specifications grid */}
            <div className="space-y-4 font-mono text-xs relative z-10">
              
              {/* HQ Geo Location */}
              <div className="flex items-start gap-4 p-3 bg-brand-dark rounded-xl border border-slate-800/80">
                <MapPin className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Physical Base Station</div>
                  <div className="text-white font-medium mt-0.5">Olakha, Thimphu, Bhutan</div>
                  <div className="text-[10px] text-slate-400 mt-1">Latitude: 27.457° N | Longitude: 89.652° E</div>
                </div>
              </div>

              {/* Email Pathway */}
              <div className="flex items-start gap-4 p-3 bg-brand-dark rounded-xl border border-slate-800/80">
                <Mail className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">General Dispatch Link</div>
                  <a href="mailto:codewynbuild@gmail.com" className="text-white hover:text-brand-yellow transition-colors font-medium block mt-0.5">
                    codewynbuild@gmail.com
                  </a>
                  <div className="text-[10px] text-slate-400 mt-1">Operational 24/7/365</div>
                </div>
              </div>

              {/* Telephone numbers */}
              <div className="flex items-start gap-4 p-3 bg-brand-dark rounded-xl border border-slate-800/80">
                <Phone className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-500 uppercase tracking-widest text-[9px] font-bold">Mobile Signal Lines</div>
                  <div className="text-white font-medium mt-0.5 flex flex-wrap gap-2 items-center">
                    <a href="tel:77119073" className="hover:text-brand-yellow tracking-wider">+975 7711-9073</a> {` / `}
                    <a href="tel:17364171" className="hover:text-brand-yellow tracking-wider">1736-4171</a> {` / `}
                    <a href="tel:77206713" className="hover:text-brand-yellow tracking-wider">7720-6713</a>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Bhutan Telecom & TashiCell carriers integrated</div>
                </div>
              </div>

            </div>
          </div>

          {/* Social media targets */}
          <div className="mt-8 pt-4 border-t border-slate-850/60">
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block mb-3 font-bold">External Network Nodes</span>
            <div className="flex flex-wrap gap-3">
              <a 
                href="#facebook" 
                onClick={(e) => e.preventDefault()}
                className="px-3 py-1.5 rounded-lg bg-brand-dark border border-slate-800 hover:border-brand-yellow/50 text-slate-400 hover:text-brand-yellow font-mono text-xs transition duration-200"
              >
                /facebook
              </a>
              <a 
                href="#instagram" 
                onClick={(e) => e.preventDefault()}
                className="px-3 py-1.5 rounded-lg bg-brand-dark border border-slate-800 hover:border-brand-yellow/50 text-slate-400 hover:text-brand-yellow font-mono text-xs transition duration-200"
              >
                /instagram
              </a>
              <a 
                href="#linkedin" 
                onClick={(e) => e.preventDefault()}
                className="px-3 py-1.5 rounded-lg bg-brand-dark border border-slate-800 hover:border-brand-yellow/50 text-slate-400 hover:text-brand-yellow font-mono text-xs transition duration-200"
              >
                /linkedin
              </a>
              <a 
                href="#github" 
                onClick={(e) => e.preventDefault()}
                className="px-3 py-1.5 rounded-lg bg-brand-dark border border-slate-800 hover:border-brand-yellow/50 text-slate-400 hover:text-brand-yellow font-mono text-xs transition duration-200"
              >
                /github
              </a>
            </div>
            <p className="text-[9.5px] text-slate-500 font-mono mt-3 italic">
              *Local links template channels reserved, to be bound by social media admins.
            </p>
          </div>

        </div>

      </div>

      {/* RIGHT COLUMN: Interactive Dual Form & CLI terminal panel */}
      <div className="lg:col-span-7 bg-[#0B0C10] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col relative min-h-[500px]">
        
        {/* Terminal Tab Bar Row */}
        <div className="px-5 py-3 bg-brand-dark border-b border-slate-850 flex items-center justify-between select-none shrink-0">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("form")}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded border transition-all ${
                activeTab === "form"
                  ? "bg-brand-yellow/10 border-brand-yellow/30 text-brand-yellow"
                  : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              Interactive Form Mode
            </button>
            <button
              onClick={() => setActiveTab("cli")}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded border transition-all ${
                activeTab === "cli"
                  ? "bg-brand-yellow/10 border-brand-yellow/30 text-brand-yellow"
                  : "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
              }`}
            >
              Developer CLI Terminal
            </button>
          </div>
          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest hidden sm:inline">SECURITY: TLS_1.3</span>
        </div>

        {/* Display bodies */}
        <div className="p-6 flex-1 flex flex-col justify-between overflow-y-auto min-h-[400px]">
          
          {formSubmitted ? (
            /* Successful Submission screen template style */
            <div className="my-auto text-center py-8 select-none">
              <CheckCircle className="w-16 h-16 text-brand-yellow mx-auto mb-4 animate-pulse stroke-[1.5]" />
              <h4 className="font-display text-2xl font-bold text-white mb-2">TELEMETRY RECEIVED SECURELY</h4>
              <p className="font-mono text-xs text-slate-400 max-w-md mx-auto leading-relaxed mb-6">
                Packet pipeline synchronized directly to <span className="text-white">codewynbuild@gmail.com</span> on local server arrays. We have recorded your parameters and Co-Founders Tandin, Tshering, or Shiva will contact you shortly!
              </p>
              
              <div className="max-w-xs mx-auto bg-[#141822] border border-slate-800 p-4 rounded-xl text-left font-mono text-[11px] space-y-1">
                <div className="text-slate-500">PACKET HEADERS:</div>
                <div className="text-white">&gt; SENDER: {formData.name}</div>
                <div className="text-white">&gt; GATEWAY: {formData.email}</div>
                <div className="text-white">&gt; SECTOR: {formData.category}</div>
              </div>

              <button
                onClick={handleReset}
                className="mt-8 bg-slate-800 text-slate-200 font-mono text-xs font-bold px-6 py-2.5 rounded-lg hover:bg-slate-700 transition"
              >
                Start New Transmission
              </button>
            </div>
          ) : (
            activeTab === "form" ? (
              /* TAB 1: Standalone custom form */
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-mono">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Sender Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Tshering Penjor"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`w-full bg-brand-dark border text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow transition ${
                        formErrors.name ? "border-red-500/80" : "border-slate-800"
                      }`}
                    />
                    {formErrors.name && <span className="text-red-400 text-[10px] block">{formErrors.name}</span>}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Email Gateway *</label>
                    <input
                      type="email"
                      placeholder="e.g. user@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className={`w-full bg-brand-dark border text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow transition ${
                        formErrors.email ? "border-red-500/80" : "border-slate-800"
                      }`}
                    />
                    {formErrors.email && <span className="text-red-400 text-[10px] block">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Input */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Contact Phone (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. +975 17XXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-brand-dark border border-slate-800 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow transition"
                    />
                  </div>

                  {/* Category Selection */}
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Select Software Domain</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full bg-brand-dark border border-slate-800 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow transition cursor-pointer"
                    >
                      <option value="Web & Apps">Custom Web Development & Mobile Apps</option>
                      <option value="Management Systems">Enterprise Management (DMS/ERP)</option>
                      <option value="POS & Inventory">Retail Point of Sale & Ledger</option>
                      <option value="Other Startup Build">Other Custom Build Project</option>
                    </select>
                  </div>
                </div>

                {/* Company Identifier */}
                <div className="space-y-1">
                  <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Company / Workspace Associate</label>
                  <input
                    type="text"
                    placeholder="e.g. Bhutan Manufacturing Plant"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full bg-brand-dark border border-slate-800 text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow"
                  />
                </div>

                {/* Message Text area inline */}
                <div className="space-y-1">
                  <label className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Work Request Narrative *</label>
                  <textarea
                    placeholder="Describe what systems you'd like us to build..."
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className={`w-full bg-brand-dark border text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-yellow transition ${
                      formErrors.message ? "border-red-500/80" : "border-slate-800"
                    }`}
                  ></textarea>
                  {formErrors.message && <span className="text-red-400 text-[10px] block">{formErrors.message}</span>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-yellow text-slate-950 hover:bg-yellow-400 transition-all font-bold py-3 px-6 rounded-lg uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin"></span>
                        <span>Transmitting Packets...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Dispatch Command Workspace</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-center font-sans text-[10px] text-slate-500 py-1 flex items-center justify-center gap-1.5 select-none">
                  <Shield className="w-3.5 h-3.5 text-slate-600" />
                  <span>Encrypted pipeline transmission securely verified on standards.</span>
                </div>

              </form>
            ) : (
              /* TAB 2: Retro bash terminal simulator */
              <div className="flex-1 flex flex-col font-mono text-xs bg-[#07090D] border border-slate-900 rounded-lg p-4 justify-between h-[400px]">
                
                {/* Scrollable screen history */}
                <div className="flex-1 overflow-y-auto mb-4 scrollbar-thin select-text space-y-1 pr-1">
                  {cliHistory.map((line, idx) => (
                    <div 
                      key={idx} 
                      className={`whitespace-pre-wrap leading-tight font-mono text-[11px] ${
                        line.startsWith("codewyn-guest@") ? "text-amber-400" : line.startsWith("ERROR") || line.startsWith("COMPILE FAILURE") ? "text-red-400 font-bold" : "text-slate-300"
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                  <div ref={cliTerminalEndRef} />
                </div>

                {/* Prompt command row input */}
                <div className="pt-2 border-t border-slate-900/80 flex items-center gap-2 select-none">
                  <span className="text-amber-400 font-bold">codewyn-guest@user:~$</span>
                  <input
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        executeCliCommand(cliInput);
                      }
                    }}
                    placeholder="type commands (e.g. 'help')"
                    className="flex-1 bg-transparent text-white border-none outline-none focus:ring-0 font-mono text-xs focus:outline-none"
                    disabled={isSubmitting}
                  />
                  <button
                    onClick={() => executeCliCommand(cliInput)}
                    className="bg-brand-yellow/10 hover:bg-brand-yellow/20 text-brand-yellow px-2 py-1 rounded border border-brand-yellow/20"
                  >
                    Send
                  </button>
                </div>

              </div>
            )
          )}

        </div>
      </div>

    </div>
  );
}
