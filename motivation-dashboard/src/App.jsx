import { useState, useEffect } from 'react';

export default function App() {
  const [quoteData, setQuoteData] = useState({ content: '', author: '' });
  const [loading, setLoading] = useState(false);

  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem('likedQuotes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('likedQuotes', JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data = await response.json();
      setQuoteData({ content: data.quote, author: data.author });
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuoteData({ content: "Oops! Could not fetch a quote. Please check your connection.", author: "System" });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const isLiked = likedQuotes.some((q) => q.content === quoteData.content);

  const toggleLike = () => {
    if (isLiked) {
      setLikedQuotes(likedQuotes.filter((q) => q.content !== quoteData.content));
    } else {
      setLikedQuotes([{ ...quoteData, id: Date.now() }, ...likedQuotes]); 
    }
  };

  const removeQuoteFromList = (contentToRemove) => {
    setLikedQuotes(likedQuotes.filter((q) => q.content !== contentToRemove));
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        body {
          margin: 0;
          padding: 0;
          background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);
          min-height: 100vh;
        }
        .app-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 40px;
          border-radius: 24px;
          width: 100%;
          maxWidth: 550px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05);
          border: 1px solid rgba(255,255,255,0.4);
        }
        .quote-box {
          position: relative;
          background: #f8fafc;
          padding: 30px;
          border-radius: 16px;
          min-height: 160px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          margin-bottom: 30px;
          border-left: 6px solid #8e2de2;
          transition: all 0.3s ease;
          z-index: 1;
        }
        .quote-box:hover {
          box-shadow: 0 10px 25px rgba(142, 45, 226, 0.15);
          transform: translateY(-2px);
        }
        .quote-icon {
          position: absolute;
          top: -10px;
          left: 15px;
          font-size: 80px;
          color: rgba(142, 45, 226, 0.3);
          font-family: serif;
          line-height: 1;
          z-index: 0;
        }
        .btn {
          flex: 1;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .btn:active {
          transform: scale(0.96);
        }
        .btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        .btn-primary {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
        }
        .btn-primary:hover:not(:disabled) {
          box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
          transform: translateY(-2px);
        }
        .btn-like {
          background: #f1f5f9;
          color: #475569;
        }
        .btn-like.liked {
          background: #ffe4e6;
          color: #e11d48;
        }
        .btn-like:hover:not(:disabled) {
          background: #e2e8f0;
        }
        .btn-like.liked:hover:not(:disabled) {
          background: #fecdd3;
        }
        .collection-list {
          list-style: none;
          padding: 0;
          margin: 0;
          max-height: 250px;
          overflow-y: auto;
          padding-right: 5px;
        }
        /* Custom Scrollbar */
        .collection-list::-webkit-scrollbar {
          width: 6px;
        }
        .collection-list::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .collection-list::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .list-item {
          background: #ffffff;
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 12px;
          border: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          animation: slideIn 0.3s ease-out forwards;
          transition: all 0.2s ease;
        }
        .list-item:hover {
          border-color: #94a3b8;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .remove-btn {
          background: transparent;
          color: #94a3b8;
          border: none;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
        }
        .remove-btn:hover {
          background: #fee2e2;
          color: #ef4444;
          transform: rotate(90deg);
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .loading-text {
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          color: #8e2de2;
          font-weight: 600;
          text-align: center;
        }
      `}</style>

      <div className="app-container">
        <div className="glass-card">
          <h1 style={{ textAlign: 'center', margin: '0 0 30px 0', fontSize: '32px', color: '#1e293b', fontWeight: '800', letterSpacing: '-0.5px' }}>
            Daily Inspiration ✨
          </h1>

          <div className="quote-box">
            <span className="quote-icon">"</span>
            {loading ? (
              <p className="loading-text">Summoning wisdom...</p>
            ) : (
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '500', lineHeight: '1.6', margin: '0 0 16px 0', color: '#334155' }}>
                  {quoteData.content}
                </h2>
                <p style={{ textAlign: 'right', margin: 0, color: '#64748b', fontWeight: '600', fontSize: '15px' }}>
                  — <span style={{ color: '#8e2de2' }}>{quoteData.author}</span>
                </p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
          <button 
              className="btn btn-primary"
              onClick={fetchQuote} 
              disabled={loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.21L21.5 8"/>
              </svg>
              New Quote
            </button>
            
            <button 
              className={`btn btn-like ${isLiked ? 'liked' : ''}`}
              onClick={toggleLike} 
              disabled={loading || !quoteData.content || quoteData.author === "System"}
            >
              {isLiked ? (
                <>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  Saved
                </>
              ) : (
                <>
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  Save It
                </>
              )}
            </button>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', color: '#475569', margin: 0, fontWeight: '700' }}>
                Your Collection
              </h3>
              <span style={{ background: '#f1f5f9', color: '#64748b', padding: '4px 12px', borderRadius: '20px', fontSize: '14px', fontWeight: '600' }}>
                {likedQuotes.length}
              </span>
            </div>
            
            <ul className="collection-list">
              {likedQuotes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#94a3b8' }}>
                  <svg style={{ margin: '0 auto 10px', display: 'block' }} width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                  <p style={{ margin: 0, fontSize: '14px' }}>Your collection is empty.</p>
                </div>
              ) : (
                likedQuotes.map((q, index) => (
                  <li key={q.id || index} className="list-item">
                    <div style={{ flex: 1 }}>
                      <span style={{ color: '#334155', fontSize: '14px', lineHeight: '1.4', display: 'block' }}>"{q.content}"</span>
                      <span style={{ color: '#8e2de2', fontWeight: '600', fontSize: '12px', display: 'block', marginTop: '6px' }}>
                        — {q.author}
                      </span>
                    </div>
                    
                    <button 
                      className="remove-btn"
                      onClick={() => removeQuoteFromList(q.content)}
                      title="Remove from collection"
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
          
        </div>
      </div>
    </>
  );
}