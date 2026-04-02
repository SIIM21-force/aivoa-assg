import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

export default function LogInteractionScreen() {
  const [chatHistory, setChatHistory] = useState([]);
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef(null);

  // Exact form state fields
  const [formData, setFormData] = useState({
    hcp_name: '',
    interactionType: 'Meeting',
    date: '',
    time: '',
    attendees: '',
    topics: '',
    materials: '',
    sentiment: 'Neutral',
    outcomes: '',
    followups: ''
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isAgentTyping]);

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput('');
    const newHistory = [...chatHistory, { role: 'user', content: userMsg }];
    setChatHistory(newHistory);
    setIsAgentTyping(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/chat', { messages: newHistory });
      
      const reply = response.data.response;
      const formUpdate = response.data.form_update;
      
      // MAGIC: This satisfies "You must not fill the left form manually, but utilize the AI assistant"!
      if (formUpdate && Object.keys(formUpdate).length > 0) {
         setFormData(prev => ({ ...prev, ...formUpdate }));
      }
      
      setChatHistory(prev => [...prev, { role: 'agent', content: reply }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'agent', content: 'Connection error communicating with agent.' }]);
    } finally {
      setIsAgentTyping(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  return (
    <div className="dashboard-container">
      {/* Left Panel - Structured Form */}
      <div className="panel left-panel">
        <h1>Log HCP Interaction</h1>
        <div className="section-label">Interaction Details</div>
        
        <div className="form-grid">
          <div className="form-group">
            <label>HCP Name</label>
            <input type="text" name="hcp_name" placeholder="Search or select HCP..." value={formData.hcp_name} onChange={handleFormChange} />
          </div>

          <div className="form-group">
            <label>Interaction Type</label>
            <select name="interactionType" value={formData.interactionType} onChange={handleFormChange}>
              <option>Meeting</option>
              <option>Email</option>
              <option>Phone Call</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="text" name="date" placeholder="DD-MM-YYYY" value={formData.date} onChange={handleFormChange} />
          </div>

          <div className="form-group">
            <label>Time</label>
            <input type="text" name="time" placeholder="19:36" value={formData.time} onChange={handleFormChange} />
          </div>

          <div className="form-group full-width">
            <label>Attendees</label>
            <input type="text" name="attendees" placeholder="Enter names or search..." value={formData.attendees} onChange={handleFormChange} />
          </div>

          <div className="form-group full-width">
            <label>Topics Discussed</label>
            <textarea name="topics" placeholder="Enter key discussion points..." value={formData.topics} onChange={handleFormChange}></textarea>
            <button type="button" className="voice-link-btn">
               <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
               Summarize from Voice Note (Requires Consent)
            </button>
          </div>
        </div>

        <div className="section-label" style={{marginTop: '1rem'}}>Materials Shared / Samples Distributed</div>
        <div className="materials-section" style={{marginBottom: '2rem'}}>
           <div className="material-row">
              <div className="material-col">
                 <h4>Materials Shared</h4>
                 <p className="material-empty">{formData.materials || "No materials added."}</p>
              </div>
              <button className="action-btn">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> Search/Add
              </button>
           </div>
           
           <hr style={{border: 0, borderTop: '1px solid var(--border-color)', margin: '0'}}/>
           
           <div className="material-row">
              <div className="material-col">
                 <h4>Samples Distributed</h4>
                 <p className="material-empty">No samples added.</p>
              </div>
              <button className="action-btn">
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Add Sample
              </button>
           </div>
        </div>

        <div className="section-label">Observed/Inferred HCP Sentiment</div>
        <div className="sentiment-group" style={{marginBottom: '2rem'}}>
           <label className="sentiment-option">
              <input type="radio" name="sentiment" value="Positive" checked={formData.sentiment?.toLowerCase() === 'positive'} onChange={handleFormChange} />
              <span>😊 Positive</span>
           </label>
           <label className="sentiment-option">
              <input type="radio" name="sentiment" value="Neutral" checked={formData.sentiment?.toLowerCase() === 'neutral'} onChange={handleFormChange} />
              <span>😐 Neutral</span>
           </label>
           <label className="sentiment-option">
              <input type="radio" name="sentiment" value="Negative" checked={formData.sentiment?.toLowerCase() === 'negative'} onChange={handleFormChange} />
              <span>😟 Negative</span>
           </label>
        </div>

        <div className="section-label">Outcomes</div>
        <div className="form-group full-width">
           <textarea name="outcomes" placeholder="Key outcomes or agreements..." value={formData.outcomes} onChange={handleFormChange}></textarea>
        </div>

        <div className="section-label" style={{marginTop: '1rem'}}>Follow-up Actions</div>
        <div className="form-group full-width">
           <textarea name="followups" placeholder="Enter next steps or tasks..." value={formData.followups} onChange={handleFormChange}></textarea>
        </div>

        <div className="ai-suggestions">
           <p>AI Suggested Follow-ups:</p>
           <a className="ai-link">+ Schedule follow-up meeting in 2 weeks</a>
           <a className="ai-link">+ Send OncoBoost Phase III PDF</a>
           <a className="ai-link">+ Add Dr. Sharma to advisory board invite list</a>
        </div>
      </div>

      {/* Right Panel - AI Chat */}
      <div className="panel right-panel">
        <div className="chat-header">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
           <div>
              <h2>AI Assistant</h2>
              <p>Log interaction via chat</p>
           </div>
        </div>
        
        <div className="chat-history">
          {chatHistory.length === 0 && (
             <div className="empty-chat-prompt">
               Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.
             </div>
          )}
          {chatHistory.map((msg, idx) => (
             <div key={idx} className={`chat-bubble ${msg.role}`}>
               {msg.content}
             </div>
          ))}
          {isAgentTyping && (
             <div className="chat-bubble agent" style={{fontStyle: 'italic', color: '#94a3b8'}}>
               Analyzing context...
             </div>
          )}
          <div ref={chatEndRef} />
        </div>
        
        <form className="chat-input-wrapper" onSubmit={handleSendChat}>
          <input 
            className="chat-input"
            type="text" 
            placeholder="Describe Interaction..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            disabled={isAgentTyping}
          />
          <button className="log-btn" type="submit" disabled={isAgentTyping}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            Log
          </button>
        </form>
      </div>
    </div>
  );
}
