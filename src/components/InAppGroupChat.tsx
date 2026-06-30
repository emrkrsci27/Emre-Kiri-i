import React, { useState, useRef, useEffect } from 'react';
import { AppMessage, User } from '../types';
import { Send, MessageSquare, Shield, Users, Bot } from 'lucide-react';

interface InAppGroupChatProps {
  currentUser: User;
  messages: AppMessage[];
  onSendMessage: (groupId: 'sales' | 'confirmation' | 'field', text: string) => void;
  activeGroup: 'sales' | 'confirmation' | 'field';
  onGroupChange?: (groupId: 'sales' | 'confirmation' | 'field') => void;
  allowedGroups: Array<'sales' | 'confirmation' | 'field'>;
}

export default function InAppGroupChat({
  currentUser,
  messages,
  onSendMessage,
  activeGroup,
  onGroupChange,
  allowedGroups
}: InAppGroupChatProps) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Group Details
  const groupDetails = {
    sales: {
      name: '📣 Satış Ekibi Koordinasyon',
      desc: 'Hedef bölge aramaları ve yeni iş bildirimleri (Uygulama İçi)',
      color: 'bg-emerald-600'
    },
    confirmation: {
      name: '🤝 Komfirme & Yönetim Grubu',
      desc: 'İş onaylama, teyit aramaları ve çekim planlama (Uygulama İçi)',
      color: 'bg-indigo-600'
    },
    field: {
      name: '🎥 Saha & Çekim Ekibi',
      desc: 'Günlük çekim planı, dakikalar ve gider bildirimleri (Uygulama İçi)',
      color: 'bg-amber-600'
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeGroup]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(activeGroup, inputText.trim());
    setInputText('');
  };

  const filteredMessages = messages.filter((m) => m.groupId === activeGroup);

  return (
    <div className="flex flex-col h-[500px] bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden" id="in-app-chat-container">
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
            <MessageSquare className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-base">
              {groupDetails[activeGroup]?.name}
            </h3>
            <p className="text-xs text-slate-400">
              {groupDetails[activeGroup]?.desc}
            </p>
          </div>
        </div>

        {/* Group Selector (only shown if user has access to multiple groups) */}
        {allowedGroups.length > 1 && (
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 self-start md:self-auto">
            {allowedGroups.map((gId) => (
              <button
                key={gId}
                onClick={() => onGroupChange && onGroupChange(gId)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  activeGroup === gId
                    ? 'bg-emerald-500 text-slate-950 shadow-md font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {gId === 'sales' ? 'Satış' : gId === 'confirmation' ? 'Teyit' : 'Saha'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Messages Window */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-3"
        style={{
          backgroundImage: `radial-gradient(#1e293b 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
          backgroundColor: '#0b1329'
        }}
      >
        {filteredMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-2">
            <MessageSquare className="w-8 h-8 opacity-40" />
            <p className="text-sm">Bu grupta henüz mesaj bulunmuyor.</p>
          </div>
        ) : (
          filteredMessages.map((msg) => {
            const isMe = msg.senderName === currentUser.name;
            const isSystemMsg = msg.isSystem;

            if (isSystemMsg) {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <div className="bg-slate-950/80 border border-emerald-500/20 text-emerald-400 px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-2 max-w-[90%] shadow-md font-mono text-center">
                    <Bot className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{msg.text}</span>
                    <span className="text-[10px] text-slate-500 ml-1 font-sans">{msg.timestamp}</span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-md relative ${
                    isMe
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700'
                  }`}
                >
                  {!isMe && (
                    <span className="block text-[11px] font-bold text-emerald-400 mb-0.5 font-display">
                      {msg.senderName}
                      <span className="text-[9px] font-normal text-slate-400 ml-1.5 bg-slate-900/50 px-1.5 py-0.5 rounded">
                        {msg.senderRole === 'sales' ? 'Satış' : msg.senderRole === 'confirmation' ? 'Teyit' : msg.senderRole === 'field' ? 'Saha' : 'Admin'}
                      </span>
                    </span>
                  )}
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  <span className={`block text-[10px] text-right mt-1 ${isMe ? 'text-emerald-200' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Message Input Bar */}
      <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Şirket içi mesaja yanıt yazın..."
          className="flex-1 bg-slate-900 text-sm text-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 border border-slate-800 placeholder-slate-500"
          id="message-input-field"
        />
        <button
          type="submit"
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 p-2.5 rounded-xl transition-all shadow-md font-semibold flex items-center justify-center flex-shrink-0"
          id="send-message-button"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
