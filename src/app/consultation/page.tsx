"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, Clock, TrendingUp, Users, Send, MessageCircle, Zap, Shield } from "lucide-react";
import { SITE } from "@/data/siteConfig";
import { insertLead, SUPABASE_READY } from "@/lib/leads";
import { SERVICES } from "@/data/services";
import { useBudgetOptions } from "@/utils/useBudgetOptions";
import { trackLead, trackContactClick } from "@/lib/trackLead";
import { LEAD_COUNTRIES, OTHER_COUNTRY, visitorCountryName, hasContactChannel } from "@/lib/leadCountry";

export default function ConsultationPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name:"", email:"", phone:"", country:"", service:"", website_social:"", budget:"", business:"" });
  const budgetOptions = useBudgetOptions();
  const [status, setStatus] = useState<"idle"|"sending"|"err"|"need-contact">("idle");

  // Pre-fill the visitor's country from the geo cookie (after mount, to stay hydration-safe).
  useEffect(() => {
    setForm((f) => (f.country ? f : { ...f, country: visitorCountryName() }));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    // One way to reply is enough: WhatsApp/phone or email.
    if (!hasContactChannel(form.phone, form.email)) { setStatus("need-contact"); return; }
    setStatus("sending");

    // Save into the CRM (Manage Leads) — best effort, doesn't block the redirect.
    if (SUPABASE_READY) {
      try {
        const notes = [
          form.country && `Country: ${form.country}`,
          form.business,
          form.website_social && `Website/Social: ${form.website_social}`,
          form.budget && `Budget: ${form.budget}`,
        ].filter(Boolean).join(" · ");
        await insertLead({
          name: form.name, email: form.email, phone: form.phone,
          service: form.service, message: notes, source: "website", status: "new",
        });
      } catch { /* ignore */ }
    }

    try {
      const r = await fetch(`https://formspree.io/f/${SITE.formspree}`, {
        method:"POST",
        headers:{"Content-Type":"application/json",Accept:"application/json"},
        body: JSON.stringify({...form, _subject:"Free Consultation Request — HaadinGlobal"}),
      });
      if (r.ok) {
        trackLead("consultation-form", form.country);
        router.push(`/thank-you?name=${encodeURIComponent(form.name)}`);
      } else {
        setStatus("err");
      }
    } catch { setStatus("err"); }
  }

  return (
    <main className="min-h-screen bg-[#020205]">
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020205] via-[#0a0215] to-[#020205]"/>
        <div className="absolute top-20 left-10 w-80 h-80 bg-red-600/10 rounded-full blur-[120px] pointer-events-none"/>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-rose-800/8 rounded-full blur-[100px] pointer-events-none"/>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* LEFT */}
            <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:0.6}}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/12 border border-green-500/25 text-green-300 text-sm font-bold mb-6">
                <Zap size={13}/> 100% Free · No Obligation
              </div>
              <h1 className="font-display font-black text-white mb-5">
                Free Strategy<span className="block gradient-text">Consultation</span>
              </h1>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                In 30 minutes, our expert will analyze your digital presence, identify growth opportunities, and create a custom roadmap — completely free.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {icon:<TrendingUp size={17}/>,t:"Full Digital Audit",d:"Complete review of your website, SEO, ads & social media"},
                  {icon:<CheckCircle size={17}/>,t:"Growth Opportunities",d:"Top 3 fastest ROI opportunities identified for your business"},
                  {icon:<Users size={17}/>,t:"Custom 90-Day Roadmap",d:"Actionable growth plan with clear milestones"},
                  {icon:<Clock size={17}/>,t:"Zero Pressure",d:"Genuinely free — no aggressive sales or hidden agenda"},
                  {icon:<Shield size={17}/>,t:"Pakistan, Gulf, UK & US Experience",d:"Clients in Pakistan, Saudi Arabia and the UAE; Arabic and English work"},
                ].map((item,i) => (
                  <motion.div key={item.t}
                    initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0.15+i*0.08}}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/4 border border-white/8 hover:border-red-500/20 transition-all"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-800 flex items-center justify-center text-white flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="font-semibold text-white text-sm">{item.t}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{item.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </motion.div>

            {/* RIGHT */}
            <motion.div initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{delay:0.2,duration:0.6}}>
              <div className="card p-8">
                {(
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-white font-black text-xl">Book Your Free Session</h2>
                      <span className="text-xs text-green-300 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20 font-bold">FREE</span>
                    </div>
                    <form onSubmit={submit} className="space-y-4" data-lead-form="consultation">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="consult-name">Your Name *</label>
                          <input id="consult-name" autoComplete="name" type="text" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"/>
                        </div>
                        <div>
                          <label htmlFor="consult-country">Country</label>
                          <select id="consult-country" autoComplete="country-name" value={form.country} onChange={e=>setForm({...form,country:e.target.value})}>
                            {LEAD_COUNTRIES.map(c => <option key={c.code} value={c.name}>{c.name}</option>)}
                            <option value={OTHER_COUNTRY}>Other country</option>
                          </select>
                        </div>
                      </div>
                      <p className="text-slate-400 text-xs -mb-1">WhatsApp or email: one is enough.</p>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="consult-phone">WhatsApp Number</label>
                          <input id="consult-phone" autoComplete="tel" type="tel" value={form.phone} onChange={e=>{setForm({...form,phone:e.target.value}); if (status==="need-contact") setStatus("idle");}} placeholder="+966 / +971 / +92 …"/>
                        </div>
                        <div>
                          <label htmlFor="consult-email">Email Address</label>
                          <input id="consult-email" autoComplete="email" type="email" value={form.email} onChange={e=>{setForm({...form,email:e.target.value}); if (status==="need-contact") setStatus("idle");}} placeholder="you@example.com"/>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="consult-service">Service of Interest</label>
                        <select id="consult-service" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                          <option value="">Select service...</option>
                          {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                          <option value="Not sure — guide me">Not sure — guide me</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="consult-website">Your Website or Social Media <span className="text-slate-500 text-xs font-normal">(optional)</span></label>
                        <input id="consult-website" type="text" value={form.website_social} onChange={e=>setForm({...form,website_social:e.target.value})} placeholder="https://yoursite.com or @yourhandle"/>
                      </div>
                      <div>
                        <label htmlFor="consult-budget">Monthly Budget</label>
                        <select id="consult-budget" value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}>
                          <option value="">Select budget range...</option>
                          {budgetOptions.map(b => <option key={b}>{b}</option>)}
                          <option>Project-based (one-time)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="consult-business">About Your Business</label>
                        <textarea id="consult-business" rows={3} value={form.business} onChange={e=>setForm({...form,business:e.target.value})}
                          placeholder="What do you sell? What challenge are you facing? What results do you want?"/>
                      </div>
                      {status === "need-contact" && (
                        <p role="alert" className="text-amber-300 text-sm bg-amber-500/10 px-3 py-2 rounded-lg">
                          Please add a WhatsApp number or an email so we can reply.
                        </p>
                      )}
                      {status === "err" && (
                        <p className="text-red-400 text-sm bg-red-500/10 px-3 py-2 rounded-lg">
                          Failed to send. <button type="button" onClick={() => { trackContactClick("whatsapp-consultation-error"); window.open(SITE.social.whatsapp, "_blank", "noopener,noreferrer"); }} className="underline font-semibold text-red-300">WhatsApp us directly</button>
                        </p>
                      )}
                      <button type="submit" disabled={status==="sending"}
                        className="btn-primary w-full py-4 justify-center text-base disabled:opacity-50"
                      >
                        {status==="sending"
                          ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> Sending...</>
                          : <><Send size={16}/> Book Free Consultation</>
                        }
                      </button>
                      <p className="text-center text-slate-500 text-xs">
                        Or WhatsApp: <button type="button" onClick={() => { trackContactClick("whatsapp-consultation-page"); window.open(SITE.social.whatsapp, "_blank", "noopener,noreferrer"); }} className="text-green-300 font-semibold hover:underline">+{SITE.whatsapp}</button>
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
