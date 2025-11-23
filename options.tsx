
import React from 'react';
import ReactDOM from 'react-dom/client';
// FIX: Update imports for the new informational component.
import { Info } from 'lucide-react';

// FIX: The entire component is replaced to remove API key management,
// which is against the guidelines and was causing errors.
const Options: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-xl shadow-lg border border-gray-200 p-8 space-y-6">
                <div className="text-center">
                    <Info className="mx-auto w-12 h-12 text-brand-500 mb-4" />
                    <h1 className="text-3xl font-bold text-gray-800">SweetTech R&D Mate</h1>
                    <p className="text-md text-gray-500 mt-1">Extension Settings</p>
                </div>

                <div className="text-center text-gray-600">
                    <p>
                        This extension is configured to work automatically.
                        No additional settings are required.
                    </p>
                </div>
                 <div className="text-center text-xs text-gray-400 pt-4 border-t border-gray-200">
                    <p>API key is managed via environment variables.</p>
                </div>
            </div>
        </div>
    );
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Options />
  </React.StrictMode>
);
