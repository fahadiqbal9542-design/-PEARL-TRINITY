import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, CheckCircle2 } from 'lucide-react';

interface MessageWidgetProps {
  onOpenConsultation?: () => void;
}

export const MessageWidget: React.FC<MessageWidgetProps> = ({ onOpenConsultation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      // Reset after 4 seconds
      setSubmitted(false);
      setMessage('');
      setIsOpen(false);
    }, 3500);
  };

  return (
    <>
      {/* Floating Message Button (Positioned directly ABOVE WhatsApp button) */}
      <div className="fixed bottom-22 left-6 z-50">
        <button
          id="message-floating-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Send direct message"
          className="p-[2px] rounded-full four-color-animated-border shadow-xl hover:scale-105 transition-all duration-300 group cursor-pointer"
        >
          <div className="flex items-center space-x-2 px-4 py-3 rounded-full bg-slate-900/95 text-white border border-[#9D00FF]/60 hover:bg-slate-800 transition-colors">
            <div className="relative">
              <MessageSquare className="w-5 h-5 text-[#00FF87] group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00FF87] rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#00FF87] rounded-full" />
            </div>
            <span className="hidden sm:inline-block font-semibold text-sm text-slate-100 group-hover:text-[#00FF87] transition-colors">
              Send Message
            </span>
          </div>
        </button>
      </div>

      {/* Floating Message Drawer / Popup Box */}
      {isOpen && (
        <div className="fixed bottom-36 left-6 z-50 w-80 sm:w-96 p-[2px] rounded-2xl four-color-animated-border shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-slate-900/98 rounded-[14px] p-5 shadow-2xl space-y-4 backdrop-blur-xl border border-slate-800">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00FF87] animate-pulse" />
                <span className="font-bold text-white text-sm">Pearl Trinity Quick Message</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#00FF87] mx-auto animate-bounce" />
                <h4 className="font-bold text-white text-base">Message Sent Successfully!</h4>
                <p className="text-xs text-slate-300">
                  Thank you! Our technical team at Pearl Trinity will review your request and reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="text-xs text-slate-300">
                  Have a quick question or project inquiry? Drop us a message directly:
                </p>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="Your Email or Phone *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
                  />
                </div>

                <div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF87]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#2400FF] via-[#7500FF] to-[#9D00FF] text-white font-semibold text-xs shadow-lg hover:brightness-110 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Direct Message</span>
                </button>

                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenConsultation();
                    }}
                    className="w-full py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-[#9D00FF] transition-all text-xs flex items-center justify-center space-x-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#9D00FF]" />
                    <span>Open Full Consultation Form</span>
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
