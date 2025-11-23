import { Lightbulb } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 bg-black border-t border-blue-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">
            ENViSiON XR Labs
          </h3>
          <p className="text-gray-500 mb-4 text-sm">
            AI-Powered Spatial Technology. Experience the <span className="text-blue-500">Nth Dimension</span>.
          </p>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Lightbulb className="w-4 h-4 text-blue-500" />
            <p className="text-lg text-gray-400 font-light italic">
              If you can imagine it, we can build it.
            </p>
          </div>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-blue-900 to-transparent mx-auto mb-6"></div>
          <p className="text-gray-600 text-xs">
            © 2025 ENViSiON XR Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
