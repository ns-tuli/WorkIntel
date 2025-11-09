import React, { useState } from 'react';
import { Send, Check, X, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ClientRequirements() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: "We need a mobile-responsive e-commerce platform", sender: "client", type: "requirement" },
    { id: 2, text: "Understood. Should it include inventory management?", sender: "provider", type: "requirement" },
    { id: 3, text: "Yes, with real-time stock updates and low-stock alerts", sender: "client", type: "requirement" },
    { id: 4, text: "Got it. I'll also add multi-currency payment support", sender: "provider", type: "requirement" },
    { id: 5, text: "Perfect! Can we also have customer analytics dashboard?", sender: "client", type: "requirement" },
    { id: 6, text: "Absolutely. I'll include sales reports and customer behavior tracking", sender: "provider", type: "requirement" },
  ]);
  
  const [input, setInput] = useState('');
  const [currentSender, setCurrentSender] = useState('client');
  
  const [editorText, setEditorText] = useState('E-commerce Platform Requirements:\n\n1. Mobile-responsive design for all devices\n2. Inventory management system with real-time stock updates\n3. Low-stock alerts and automated reordering\n4. Multi-currency payment gateway integration (Stripe, PayPal)\n5. Customer analytics dashboard with:\n   - Sales reports and trends\n   - Customer behavior tracking\n   - Conversion funnel analysis\n6. Product catalog with categories and search\n7. Shopping cart and checkout flow\n8. Order tracking and email notifications');
  const [originalText, setOriginalText] = useState('E-commerce Platform Requirements:\n\n1. Mobile-responsive design for all devices\n2. Inventory management system with real-time stock updates\n3. Low-stock alerts and automated reordering\n4. Multi-currency payment gateway integration (Stripe, PayPal)\n5. Customer analytics dashboard with:\n   - Sales reports and trends\n   - Customer behavior tracking\n   - Conversion funnel analysis\n6. Product catalog with categories and search\n7. Shopping cart and checkout flow\n8. Order tracking and email notifications');
  const [hasChanges, setHasChanges] = useState(false);
  const [pendingText, setPendingText] = useState('');
  const [isPending, setIsPending] = useState(false);

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: input,
        sender: currentSender,
        type: "requirement"
      }]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEditorChange = (e) => {
    setEditorText(e.target.value);
    setHasChanges(e.target.value !== originalText);
  };

  const makeChanges = () => {
    setPendingText(editorText);
    setIsPending(true);
    setHasChanges(false);
    // Simulate notification to provider
    setTimeout(() => {
      alert('Change request sent to service provider! They will be notified and can approve or discuss the changes.');
    }, 500);
  };

  const discardChanges = () => {
    setEditorText(isPending ? pendingText : originalText);
    setHasChanges(false);
  };

  const approveChanges = () => {
    setOriginalText(pendingText);
    setEditorText(pendingText);
    setPendingText('');
    setIsPending(false);
  };

  const rejectChanges = () => {
    setEditorText(originalText);
    setPendingText('');
    setIsPending(false);
  };

  const cancelRequest = () => {
    setEditorText(originalText);
    setPendingText('');
    setIsPending(false);
  };

  const getHighlightedText = () => {
    const compareText = isPending ? pendingText : editorText;
    const baseText = originalText;
    
    if (compareText === baseText) return compareText;
    
    // Split into words while preserving whitespace
    const originalWords = baseText.split(/(\s+)/);
    const currentWords = compareText.split(/(\s+)/);
    
    // Use a simple LCS-based diff to maintain position
    const result = [];
    let i = 0; // pointer for original
    let j = 0; // pointer for current
    
    while (i < originalWords.length || j < currentWords.length) {
      const origWord = originalWords[i] || '';
      const currWord = currentWords[j] || '';
      
      // Both words are the same
      if (origWord === currWord) {
        result.push(<span key={`same-${i}-${j}`}>{currWord}</span>);
        i++;
        j++;
      }
      // Current word exists later in original - it's an addition
      else if (j < currentWords.length && originalWords.slice(i).includes(currWord)) {
        if (currWord.trim()) {
          result.push(
            <span key={`add-${j}`} className="bg-emerald-200 px-1 rounded font-semibold">
              {currWord}
            </span>
          );
        } else {
          result.push(<span key={`add-space-${j}`}>{currWord}</span>);
        }
        j++;
      }
      // Original word exists later in current - it's a deletion
      else if (i < originalWords.length && currentWords.slice(j).includes(origWord)) {
        if (origWord.trim()) {
          result.push(
            <span key={`del-${i}`} className="bg-red-200 px-1 rounded line-through">
              {origWord}
            </span>
          );
        } else {
          result.push(<span key={`del-space-${i}`}>{origWord}</span>);
        }
        i++;
      }
      // Word was replaced or both pointers at end
      else {
        if (i < originalWords.length && origWord.trim()) {
          result.push(
            <span key={`del-${i}`} className="bg-red-200 px-1 rounded line-through">
              {origWord}
            </span>
          );
        }
        if (j < currentWords.length && currWord.trim()) {
          result.push(
            <span key={`add-${j}`} className="bg-emerald-200 px-1 rounded font-semibold">
              {currWord}
            </span>
          );
        }
        if (!origWord.trim() && i < originalWords.length) {
          result.push(<span key={`space-${i}`}>{origWord}</span>);
        }
        if (!currWord.trim() && j < currentWords.length) {
          result.push(<span key={`space-${j}`}>{currWord}</span>);
        }
        i++;
        j++;
      }
    }
    
    return result;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-gray-50 rounded-xl overflow-hidden shadow-sm ring-1 ring-gray-200">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Project Requirements</h1>
            <p className="mt-1 text-sm text-gray-600">E-commerce Platform Development • TechSolutions Agency</p>
          </div>
          <button
            onClick={() => navigate('/client/projects/PRJ-2025-001')}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-200 transition-colors"
          >
            Back to Project
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        {/* Messages Section */}
        <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-bold text-gray-900">Requirements Discussion</h2>
            <p className="text-xs text-gray-600 mt-1">Collaborate with your service provider to finalize requirements</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex flex-col max-w-md">
                  <span className={`text-xs font-bold mb-1 ${
                    message.sender === 'client' ? 'text-right text-blue-600' : 'text-left text-purple-600'
                  }`}>
                    {message.sender === 'client' ? 'You (Client)' : 'Service Provider'}
                  </span>
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm ${
                      message.sender === 'client'
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-white rounded-bl-sm ring-1 ring-gray-200'
                    }`}
                  >
                    <p className={`text-sm ${message.sender === 'client' ? 'text-white' : 'text-gray-800'}`}>
                      {message.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center space-x-2 mb-3">
              <button
                onClick={() => setCurrentSender('client')}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                  currentSender === 'client'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Client
              </button>
              <button
                onClick={() => setCurrentSender('provider')}
                className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors ${
                  currentSender === 'provider'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Provider
              </button>
              <span className="text-xs text-gray-500 italic">
                (Demo: Switch roles to simulate conversation)
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a requirement or ask a question..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className={`p-3 rounded-xl transition-colors duration-200 shadow-md ${
                  currentSender === 'client'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Editor Section */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Requirements Document</h2>
              <p className="text-xs text-gray-600 mt-1">Edit and request changes to the locked requirements</p>
            </div>
            <div className="flex items-center space-x-3">
              {hasChanges && (
                <span className="text-sm text-orange-600 font-bold flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                  Unsaved changes
                </span>
              )}
              {isPending && (
                <div className="flex items-center space-x-2 bg-amber-100 px-3 py-1.5 rounded-lg border-2 border-amber-300">
                  <Clock size={16} className="text-amber-700" />
                  <span className="text-sm text-amber-900 font-bold">Pending Provider Approval</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* Display Mode - No Changes */}
            {!hasChanges && !isPending && (
              <div className="prose max-w-none">
                <div className="p-4 bg-emerald-50 border-2 border-emerald-200 rounded-xl mb-4">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <p className="text-sm font-bold">Requirements are locked. Edit below to request changes.</p>
                  </div>
                </div>
                <p className="text-gray-800 whitespace-pre-wrap font-mono text-sm leading-relaxed">{editorText}</p>
              </div>
            )}
            
            {/* Edit Mode with Highlights - Unsaved Changes */}
            {hasChanges && !isPending && (
              <div className="space-y-4">
                <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
                  <p className="text-sm text-amber-900 font-bold mb-3 flex items-center gap-2">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Preview of your proposed changes:
                  </p>
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed font-mono text-sm bg-white p-4 rounded-lg">
                    {getHighlightedText()}
                  </div>
                  <div className="mt-3 p-3 bg-amber-100 rounded-lg">
                    <p className="text-xs text-amber-900 font-semibold">
                      <span className="bg-emerald-200 px-1.5 py-0.5 rounded mr-2">Green</span> = Added text
                      <span className="bg-red-200 px-1.5 py-0.5 rounded ml-4 mr-2 line-through">Red</span> = Removed text
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Pending Approval Mode - Changes Submitted */}
            {isPending && (
              <div className="space-y-4">
                <div className="p-5 bg-amber-50 border-2 border-amber-300 rounded-xl relative">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-amber-900 font-bold flex items-center gap-2">
                      <Clock size={20} className="text-amber-600" />
                      Changes awaiting provider approval:
                    </p>
                    <div className="flex items-center space-x-1 text-amber-600">
                      <span className="h-2 w-2 rounded-full bg-amber-600 animate-pulse" />
                      <span className="text-xs font-black uppercase">PENDING</span>
                    </div>
                  </div>
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed font-mono text-sm bg-white p-4 rounded-lg">
                    {getHighlightedText()}
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-amber-200 flex items-center justify-between">
                    <p className="text-xs text-amber-800 font-semibold">
                      The service provider will review your changes and respond soon.
                    </p>
                    <button
                      onClick={cancelRequest}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-bold text-sm"
                    >
                      Cancel Request
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Text Editor - Only show when not pending */}
            {!isPending && (
              <div className="mt-4">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Edit Requirements:
                </label>
                <textarea
                  value={editorText}
                  onChange={handleEditorChange}
                  className="w-full h-96 p-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  placeholder="Edit the project requirements here..."
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {hasChanges && (
            <div className="p-4 border-t-2 border-gray-200 bg-gray-50 flex items-center justify-end space-x-3">
              <button
                onClick={discardChanges}
                className="flex items-center space-x-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-bold shadow-md"
              >
                <X size={18} />
                <span>Discard Changes</span>
              </button>
              <button
                onClick={makeChanges}
                className="flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-bold shadow-md"
              >
                <Check size={18} />
                <span>Request Changes</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

