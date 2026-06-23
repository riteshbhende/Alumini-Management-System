import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ChatBox from '../components/chat/ChatBox';
import { FiSend } from 'react-icons/fi';

const Chat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi Ritesh, I reviewed your resume.', sender: 'alumni', time: '10:05 AM' },
    { id: 2, text: 'Thanks Siddharth! Any feedback on the experience section?', sender: 'student', time: '10:06 AM' },
    { id: 3, text: 'Add concrete numbers (e.g. Optimized database queries, cutting loading times by 30%).', sender: 'alumni', time: '10:08 AM' },
  ]);
  const [inputText, setInputText] = useState('');

  const activeContact = {
    name: 'Siddharth Roy',
    img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80',
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, text: inputText, sender: 'student', time: '10:10 AM' }
    ]);
    setInputText('');

    // Mock echo response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: prev.length + 1, text: "Got it. Let's schedule a Zoom call next Monday to go over details.", sender: 'alumni', time: '10:10 AM' }
      ]);
    }, 1200);
  };

  return (
    <div className="flex h-[calc(100vh-160px)] overflow-hidden gap-4 rounded-3xl animate-fade-in">
      {/* Contacts Drawer */}
      <Card className="hidden w-80 flex-col p-4 md:flex shrink-0">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Conversations</h3>
        <div className="space-y-2 overflow-y-auto">
          {[
            { name: 'Siddharth Roy', active: true, desc: 'Google SWE', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80' },
            { name: 'Neha Sharma', active: false, desc: 'Stripe PM', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
            { name: 'Rohan Deshmukh', active: true, desc: 'Microsoft Director', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
          ].map((c, i) => (
            <div key={i} className={`flex items-center gap-3 rounded-xl p-2.5 transition-colors cursor-pointer border ${i === 0 ? 'bg-brand-50/70 dark:bg-brand-950/20 border-brand-100/50 dark:border-brand-900/10' : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-850/50'}`}>
              <div className="relative">
                <img src={c.img} alt={c.name} className="h-9 w-9 rounded-lg object-cover" />
                {c.active && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{c.name}</h4>
                <p className="text-[10px] text-slate-550 dark:text-slate-400 truncate">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Messages Panel using ChatBox Wrapper */}
      <ChatBox activeUser={activeContact}>
        {/* Message Logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.sender === 'student' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-xs ${
                m.sender === 'student'
                  ? 'bg-brand-600 text-white rounded-tr-none shadow-md shadow-brand-500/10'
                  : 'bg-slate-100 text-slate-800 dark:bg-slate-850 dark:text-slate-100 rounded-tl-none'
              }`}>
                {m.text}
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 px-1">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Send Message Form */}
        <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-150 p-3.5 dark:border-slate-850">
          <Input
            id="chat-message-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message to chat in real-time..."
            className="flex-1"
          />
          <Button type="submit">
            <FiSend size={15} />
          </Button>
        </form>
      </ChatBox>
    </div>
  );
};

export default Chat;
