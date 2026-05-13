import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone, Video, MoreVertical, CheckCheck, Smile } from 'lucide-react';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  text: string;
  sender: 'system' | 'client';
  timestamp: string;
}

interface WhatsAppPanelProps {
  isOpen: boolean;
  onClose: () => void;
  shipmentId: string;
  status: string;
}

export const WhatsAppPanel = ({ isOpen, onClose, shipmentId, status }: WhatsAppPanelProps) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hello! This is Ops-TAM automated assistant. How can I help you today?", sender: 'system', timestamp: '10:00 AM' }
  ]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        const newMessage: Message = {
          id: Date.now().toString(),
          text: `Shipment Update: Order ${shipmentId} status changed to ${status}. ETA is being recalculated.`,
          sender: 'system',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newMessage]);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, status, shipmentId]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'client',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm z-[9999] bg-[#e5ddd5] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#075e54] text-white p-4 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full">
                  <X className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                  OT
                </div>
                <div>
                  <h3 className="font-bold text-sm">Ops-TAM Support</h3>
                  <p className="text-[10px] text-white/70">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5" />
                <Phone className="w-4 h-4" />
                <MoreVertical className="w-5 h-5" />
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={cn(
                    "max-w-[85%] p-2.5 rounded-xl text-sm relative shadow-sm",
                    msg.sender === 'system' 
                      ? "bg-white text-black self-start rounded-tl-none" 
                      : "bg-[#dcf8c6] text-black self-end rounded-tr-none ml-auto"
                  )}
                >
                  <p>{msg.text}</p>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px] text-foreground/40">{msg.timestamp}</span>
                    {msg.sender === 'client' && <CheckCheck className="w-3 h-3 text-blue-500" />}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="bg-[#f0f2f5] p-3 flex items-center gap-2">
              <Smile className="w-6 h-6 text-foreground/40" />
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message"
                className="flex-1 bg-white border-none rounded-lg px-4 py-2 text-sm outline-none shadow-sm"
              />
              <button 
                onClick={handleSend}
                className="w-10 h-10 bg-[#00a884] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#008f72] transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
