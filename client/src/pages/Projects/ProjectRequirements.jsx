import React, { useState } from 'react';
import { Send, Check, X, Clock } from 'lucide-react';

export default function ProjectRequirements() {
  const [messages, setMessages] = useState([
    { id: 1, text: "We need a mobile app for food delivery", sender: "client", type: "requirement" },
    { id: 2, text: "Understood. Should it support both iOS and Android?", sender: "developer", type: "requirement" },
    { id: 3, text: "Yes, both platforms with real-time tracking", sender: "client", type: "requirement" },
    { id: 4, text: "Got it. I'll also add payment integration", sender: "developer", type: "requirement" },
  ]);
  
  const [input, setInput] = useState('');
  const [currentSender, setCurrentSender] = useState('client');
  
  const [editorText, setEditorText] = useState('A mobile app for food delivery with support for both iOS and Android platforms. Features include real-time tracking and payment integration.');
  const [originalText, setOriginalText] = useState('A mobile app for food delivery with support for both iOS and Android platforms. Features include real-time tracking and payment integration.');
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
            <span key={`add-${j}`} className="bg-green-300 px-1 rounded">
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
            <span key={`del-${i}`} className="bg-red-300 px-1 rounded">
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
            <span key={`del-${i}`} className="bg-red-300 px-1 rounded">
              {origWord}
            </span>
          );
        }
        if (j < currentWords.length && currWord.trim()) {
          result.push(
            <span key={`add-${j}`} className="bg-green-300 px-1 rounded">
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
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800">Project Requirements</h1>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        {/* Messages Section */}
        <div className="flex-1 flex flex-col border-r border-gray-200 bg-white">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Requirements Discussion</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'developer' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex flex-col max-w-md">
                  <span className={`text-xs font-medium mb-1 ${
                    message.sender === 'developer' ? 'text-right text-blue-600' : 'text-left text-green-600'
                  }`}>
                    {message.sender === 'developer' ? 'Developer' : 'Client'}
                  </span>
                  <div
                    className={`px-4 py-2 rounded-2xl shadow-sm ${
                      message.sender === 'developer'
                        ? 'bg-white rounded-br-sm border border-blue-100'
                        : 'bg-white rounded-bl-sm border border-green-100'
                    }`}
                  >
                    <p className="text-gray-800 text-sm">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center space-x-2 mb-2">
              <button
                onClick={() => setCurrentSender('client')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  currentSender === 'client'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Client
              </button>
              <button
                onClick={() => setCurrentSender('developer')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  currentSender === 'developer'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Developer
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a requirement..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  currentSender === 'developer'
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Editor Section */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-700">Document Editor</h2>
            <div className="flex items-center space-x-3">
              {hasChanges && (
                <span className="text-sm text-orange-600 font-medium">Unsaved changes</span>
              )}
              {isPending && (
                <div className="flex items-center space-x-2 bg-yellow-100 px-3 py-1 rounded-full border border-yellow-300">
                  <Clock size={16} className="text-yellow-700" />
                  <span className="text-sm text-yellow-700 font-medium">Pending Approval</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {/* Display Mode - No Changes */}
            {!hasChanges && !isPending && (
              <div className="prose max-w-none">
                <p className="text-gray-800 whitespace-pre-wrap">{editorText}</p>
              </div>
            )}
            
            {/* Edit Mode with Highlights - Unsaved Changes */}
            {hasChanges && !isPending && (
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800 font-medium mb-2">Preview with changes highlighted:</p>
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {getHighlightedText()}
                  </div>
                </div>
              </div>
            )}

            {/* Pending Approval Mode - Changes Submitted */}
            {isPending && (
              <div className="space-y-4">
                <div className="p-4 bg-gray-100 border border-gray-300 rounded-lg relative">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm text-gray-700 font-medium">Changes awaiting approval:</p>
                    <div className="flex items-center space-x-1 text-yellow-600">
                      <Clock size={14} />
                      <span className="text-xs font-medium">PENDING</span>
                    </div>
                  </div>
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {getHighlightedText()}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-300 flex items-center justify-end space-x-3">
                    
                  </div>
                </div>
              </div>
            )}

            {/* Text Editor - Only show when not pending */}
            {!isPending && (
              <div className="mt-4">
                <textarea
                  value={editorText}
                  onChange={handleEditorChange}
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  placeholder="Edit the project requirements here..."
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {hasChanges && (
            <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end space-x-3">
              <button
                onClick={discardChanges}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 font-medium"
              >
                <X size={18} />
                <span>Discard</span>
              </button>
              <button
                onClick={makeChanges}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 font-medium"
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