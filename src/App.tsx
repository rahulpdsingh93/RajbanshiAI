/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Layout, View } from './components/Layout';
import { Chat } from './components/Chat';
import { ImageGen } from './components/ImageGen';
import { RajbanshiCore } from './components/RajbanshiCore';
import { Construction } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<View>('chat');

  const renderContent = () => {
    switch (view) {
      case 'chat':
        return <Chat />;
      case 'image':
        return <ImageGen />;
      case 'rajbanshi':
        return <RajbanshiCore />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
            <Construction size={48} className="animate-bounce" />
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white">Feature in Active Development</h2>
              <p>We're calibrating the quantum neural links for the {view} module.</p>
            </div>
            <button 
              onClick={() => setView('chat')}
              className="mt-4 px-6 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 transition-all"
            >
              Back to Neural Chat
            </button>
          </div>
        );
    }
  };

  return (
    <Layout currentView={view} setView={setView}>
      {renderContent()}
    </Layout>
  );
}
