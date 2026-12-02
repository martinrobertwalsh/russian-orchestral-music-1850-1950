import React,{useEffect,useState} from 'react';
import {Mail,Send,CheckCircle2} from 'lucide-react';
export function ContactModal({isOpen,onClose}:{isOpen:boolean;onClose:()=>void}){
 const [contactName,setContactName]=useState('');const [contactEmail,setContactEmail]=useState('');const [contactSubject,setContactSubject]=useState('Score Request');const [contactMessage,setContactMessage]=useState('');const [contactSent,setContactSent]=useState(false);
 useEffect(()=>{if(!isOpen)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')onClose();};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[isOpen,onClose]);
 const handleContactSubmit=(event:React.FormEvent)=>{event.preventDefault();const body=contactMessage+'\n\nFrom: '+contactName+'\nReply to: '+contactEmail;window.location.href='mailto:martinrobertwalsh@gmail.com?subject='+encodeURIComponent(contactSubject)+'&body='+encodeURIComponent(body);setContactSent(true);};
 if(!isOpen)return null;
 return <div className="fixed inset-0 z-[60] bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6" onClick={onClose}><div role="dialog" aria-modal="true" aria-label="Contact & Enquiries" className="max-w-2xl w-full" onClick={event=>event.stopPropagation()}><div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-white border-2 border-stone-300 rounded-lg p-6 sm:p-8 shadow-sm relative">
              <div className="flex items-start justify-between pb-3 border-b border-stone-200 mb-4">
                <div>
                  <div className="text-xs font-serif uppercase tracking-widest text-amber-900 mb-1">
                    Correspondence & Collaboration
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-stone-900" style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
                    Contact & Enquiries
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-serif text-sm sm:text-base font-semibold text-amber-900 hover:text-amber-950 transition-colors cursor-pointer tracking-wide"
                  aria-label="Close contact"
                >
                  Close
                </button>
              </div>
              <p className="font-serif text-sm text-stone-700 mb-6">
                Feedback welcome whether it&apos;s highlighting inaccuracies or offering suggestions - thank you
              </p>

              {contactSent ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    Email draft opened
                  </h3>
                  <p className="font-body text-xs text-stone-600 max-w-sm mx-auto">
                    Please send the message from your email application to complete your enquiry.
                  </p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="px-4 py-2 bg-stone-900 text-stone-100 rounded text-xs font-medium cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-sans">
                  <div className="p-3 bg-[#FAF8F5] border border-stone-200 rounded flex items-center gap-2 text-stone-700">
                    <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                    <span>Direct Email: </span>
                    <a href="mailto:martinrobertwalsh@gmail.com" className="font-mono text-amber-900 hover:underline">
                      martinrobertwalsh@gmail.com
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-stone-700 font-medium mb-1">Name</label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-700 font-medium mb-1">Email</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Enquiry Type</label>
                    <select
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs cursor-pointer"
                    >
                      <option value="Score Request">Request Orchestral Score or Audio Realisation</option>
                      <option value="Archival Lead">Submit a Missing Manuscript / Archival Lead</option>
                      <option value="General Query">General Musicology / Research Query</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-medium mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Your message..."
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-800 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Open Email to Martin Walsh</span>
                  </button>
                </form>
              )}
            </div>
          </div></div></div>;
}
