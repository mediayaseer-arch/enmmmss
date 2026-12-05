import React from 'react';
import { CreditCard, ShieldCheck, ChevronLeft, Wifi, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';
import { FormState } from '../types';

export default function VerificationFeePage({ formState }: { formState: FormState }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfd]">
      <AppHeader showBack backTo="/select-watch" title="تفويض ربط البطاقة" />

      <main className="flex-1 py-6 px-4 max-w-md mx-auto w-full flex flex-col justify-center">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 text-center space-y-5">
          {/* Top Icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#fbf2f4] border border-[#5B1E2E]/20 flex items-center justify-center mx-auto text-[#5B1E2E] shadow-inner">
            <CreditCard className="w-8 h-8" />
          </div>

          <div>
            <div className="inline-block px-3 py-1 bg-[#fbf2f4] text-[#5B1E2E] font-bold text-xs rounded-full mb-2">
              مصرف الإنماء · توثيق الربط الآمن
            </div>
            <h2 className="text-xl font-black text-gray-900 leading-tight">
              تفويض ربط بطاقتك بالساعة الذكية
            </h2>
          </div>

          {/* Core Message requested by user */}
          <div className="bg-[#f9f5f6] border border-[#5B1E2E]/15 rounded-2xl p-4 text-right space-y-2">
            <p className="text-xs sm:text-sm font-bold text-gray-900 leading-relaxed">
              لتفويض ربط بطاقتك يرجى دفع مبلغ 10 ريال باستخدام بطاقة الحساب الرئيسية لتوثيق وتفعيل خدمة الدفع اللاسلكي.
            </p>
            <div className="pt-2 border-t border-rose-900/10 flex items-center justify-between text-[11px] text-gray-600">
              <span>مبلغ الرسوم:</span>
              <span className="font-mono font-black text-[#5B1E2E]">10.00 ر.س</span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-gray-500 text-right">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>المبلغ معتمد ومسترجع بالكامل لتفعيل الخدمة</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#5B1E2E] shrink-0" />
              <span>معاملة مشفرة بمعايير البنك المركزي السعودي</span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => navigate('/card-link')}
            className="w-full py-4 bg-gradient-to-r from-[#DFB15B] via-[#C5A059] to-[#B08A42] hover:from-[#C5A059] text-white font-bold text-base rounded-2xl shadow-lg shadow-[#DFB15B]/25 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>متابعة لنموذج الدفع (10 ر.س)</span>
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
