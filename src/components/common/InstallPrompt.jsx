import React, { useState, useEffect } from 'react';
import { Download, Share, PlusSquare, X, Smartphone } from 'lucide-react';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed as standalone app
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isStandalone) return;

    // Check if user dismissed recently
    const dismissedAt = localStorage.getItem('rentall_install_dismissed');
    if (dismissedAt && Date.now() - Number(dismissedAt) < 1000 * 60 * 60 * 24 * 3) {
      return;
    }

    // Detect iOS Safari
    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIOS(iosDevice);

    if (iosDevice) {
      const timer = setTimeout(() => setShowPrompt(true), 2500);
      return () => clearTimeout(timer);
    }

    // Android / Desktop Chrome one-click install event
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setTimeout(() => setShowPrompt(true), 2000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('rentall_install_dismissed', String(Date.now()));
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-4 shadow-2xl sm:bottom-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1F4FD8] text-white shadow-sm">
            <Smartphone className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#14213D]">
              Install RentAll.lk App
            </h3>
            <p className="text-xs text-[#86868B]">
              ඉක්මනින් පාවිච්චි කරන්න ෆෝන් එකට ඇප් එක දාගන්න
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close"
          className="rounded-full bg-[#F5F5F7] p-1.5 text-gray-500 hover:text-gray-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {isIOS ? (
        <div className="mt-3.5 rounded-2xl bg-[#F5F7FA] p-3 text-xs leading-relaxed text-[#14213D]">
          <p className="font-semibold">iPhone එකට Install කරගන්නා ආකාරය:</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[#14213D]/85">
            <span>1. පහළ තියෙන</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 font-bold text-[#1F4FD8] shadow-2xs">
              <Share className="h-3.5 w-3.5" /> Share
            </span>
            <span>බට්න් එක ඔබන්න.</span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[#14213D]/85">
            <span>2. ඉන්පසු</span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 font-bold text-[#14213D] shadow-2xs">
              <PlusSquare className="h-3.5 w-3.5" /> Add to Home Screen
            </span>
            <span>තෝරන්න.</span>
          </div>
        </div>
      ) : (
        <div className="mt-3.5 flex gap-2">
          <button
            type="button"
            onClick={handleDismiss}
            className="flex-1 rounded-full border border-gray-200 py-2.5 text-xs font-bold text-[#14213D]"
          >
            පසුව (Later)
          </button>
          <button
            type="button"
            onClick={handleInstallClick}
            className="flex flex-[1.5] items-center justify-center gap-1.5 rounded-full bg-[#1F4FD8] py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1F4FD8]/90"
          >
            <Download className="h-4 w-4" />
            Install Now
          </button>
        </div>
      )}
    </div>
  );
}