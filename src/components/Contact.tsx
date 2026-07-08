import { useState, FormEvent } from "react";
import { Mail, MessageCircle, Instagram, FileText, Send, CheckCircle2, Copy } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("pendamnishant04@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 bg-black/40">
      {/* Cinematic background glows */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Coordinates & Brief (5 columns) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-gold">
                Initiate Project
              </span>
            </div>
            
            <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white leading-tight mb-6">
              Let's Create <span className="gold-gradient-text italic font-serif lowercase font-normal">the</span> Future.
            </h2>
            
            <p className="font-sans text-gray-400 font-light text-sm sm:text-base leading-relaxed mb-10">
              Have an agency project, a high-budget commercial ad, or short-form retention campaigns waiting to be edited? Shoot me a message. Let's make it look pristine.
            </p>

            {/* Coordinates Handles cards list */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="group glass-card p-4.5 rounded-2xl flex items-center justify-between border border-white/5 hover:border-gold/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-gold">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                      Direct Email
                    </span>
                    <a
                      href="mailto:pendamnishant04@gmail.com"
                      className="font-sans text-xs sm:text-sm font-medium text-white hover:text-gold transition-colors block mt-0.5"
                    >
                      pendamnishant04@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-gold transition-all"
                  title="Copy Email Address"
                >
                  {copiedEmail ? (
                    <span className="font-mono text-[9px] text-gold uppercase tracking-wider font-bold">
                      Copied!
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/917066464174?text=Hi%20Nishant%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="group glass-card p-4.5 rounded-2xl flex items-center gap-4 border border-white/5 hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold/5 transition-all">
                  <MessageCircle className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    Instant WhatsApp
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-white group-hover:text-gold transition-colors block mt-0.5">
                    +91 70664 64174
                  </span>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="group glass-card p-4.5 rounded-2xl flex items-center gap-4 border border-white/5 hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold/5 transition-all">
                  <Instagram className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    Social Media Profile
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-white group-hover:text-gold transition-colors block mt-0.5">
                    @nishant_pendam
                  </span>
                </div>
              </a>

              {/* Resume Card / Button */}
              <a
                href="data:text/plain;charset=utf-8,Nishant%20Pendam%20-%20Creative%20Video%20Editor%20%26%20Motion%20Artist%20Resume%20File"
                download="Nishant_Pendam_Resume.txt"
                className="group glass-card p-4.5 rounded-2xl flex items-center gap-4 border border-white/5 hover:border-gold/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold/5 transition-all">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest block">
                    Curriculum Vitae
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-white group-hover:text-gold transition-colors block mt-0.5 flex items-center gap-1.5">
                    Download Resume (PDF) <span className="text-[10px] bg-gold/10 px-1.5 py-0.5 rounded text-gold">Get File</span>
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form Panel (7 columns) */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 md:p-10 rounded-3xl border border-white/5">
              {isSubmitted ? (
                <div className="text-center py-12 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white mb-3">
                    Project Signal Dispatched!
                  </h3>
                  <p className="font-sans text-sm text-gray-400 max-w-md mx-auto leading-relaxed mb-8">
                    Your message has loaded successfully. Nishant Pendam will analyze your campaign goals and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="font-mono text-xs uppercase tracking-widest text-gold hover:text-white border-b border-gold hover:border-white pb-1 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div>
                      <label className="font-mono text-[9px] text-white/50 uppercase tracking-[0.2em] block mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 focus:border-gold p-4 rounded-xl text-white outline-none font-sans text-sm transition-all placeholder:text-white/20"
                      />
                    </div>

                    {/* Email Input */}
                    <div>
                      <label className="font-mono text-[9px] text-white/50 uppercase tracking-[0.2em] block mb-2">
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 focus:border-gold p-4 rounded-xl text-white outline-none font-sans text-sm transition-all placeholder:text-white/20"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label className="font-mono text-[9px] text-white/50 uppercase tracking-[0.2em] block mb-2">
                      Subject Matter
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Commercial Video Campaign"
                      className="w-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 focus:border-gold p-4 rounded-xl text-white outline-none font-sans text-sm transition-all placeholder:text-white/20"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="font-mono text-[9px] text-white/50 uppercase tracking-[0.2em] block mb-2">
                      Tell Me About Your Video Project *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly explain the video length, style, assets, and overall marketing goals..."
                      className="w-full bg-white/[0.01] hover:bg-white/[0.03] border border-white/10 focus:border-gold p-4 rounded-xl text-white outline-none font-sans text-sm transition-all placeholder:text-white/20 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-light text-black font-semibold text-xs tracking-widest uppercase py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50 cursor-pointer shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Dispersing Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-black" />
                        Transmit Project Brief
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
