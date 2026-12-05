import React, { useState } from 'react';
import { AlertCircle, User, Wifi } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';
import { FormState, LOGO_SRC } from '../types';
import { createCardRequest } from '../api';

export default function FormPage({
  formState,
  setFormState
}: {
  formState: FormState;
  setFormState: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim()) {
      setErrorMsg('يرجى إدخال الاسم الكامل');
      return;
    }
    if (!formState.phone.trim() || formState.phone.length < 9) {
      setErrorMsg('يرجى إدخال رقم جوال سعودي صحيح (9 أرقام)');
      return;
    }
    if (!formState.termsAccepted) {
      setErrorMsg('يرجى الموافقة على الشروط والأحكام للمتابعة');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);
    try {
      await createCardRequest({
        name: formState.fullName.trim(),
        mobile: formState.phone.trim(),
        idNumber: formState.isExistingCustomer === 'نعم' ? 'عميل مصرف الإنماء' : 'عميل جديد',
        cardType: formState.watchColor,
        address: `${formState.watchSize || '45mm'} - ${formState.strapType || 'silicone'}`,
        date: new Date().toISOString().slice(0, 10),
        step: 'form'
      });
    } catch {
      // Proceed even if network is slow
    } finally {
      setSubmitting(false);
      navigate('/select-watch');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfd]">
      <AppHeader showBack backTo="/" title="الخطوة 1: بيانات العميل" />

      <main className="flex-1 py-6 px-4 max-w-md mx-auto w-full">
        {/* Main Card Container */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
          <div className="mb-6 text-center border-b border-gray-100 pb-4">
            <h2 className="text-xl font-bold text-gray-900">طلب الساعة الذكية</h2>
            <p className="text-xs text-gray-500 mt-1">
              الرجاء إدخال بياناتك المسجلة لدى مصرف الإنماء لإرسال الساعة إلى عنوانك
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name Input */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                الاسم الكامل <span className="text-[#5B1E2E]">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  placeholder="أسم العميل الثلاثي والقبيلة"
                  className="w-full px-4 py-3 bg-gray-50/70 border border-gray-300 rounded-xl text-sm focus:bg-white focus:border-[#5B1E2E] focus:ring-2 focus:ring-[#5B1E2E]/20 outline-none transition-all placeholder:text-gray-400"
                />
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Phone Number Input */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                رقم الهاتف <span className="text-[#5B1E2E]">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="tel"
                  dir="ltr"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value.replace(/\D/g, '') })}
                  placeholder="5XXXXXXXX"
                  maxLength={9}
                  className="w-full pl-4 pr-20 py-3 bg-gray-50/70 border border-gray-300 rounded-xl text-sm text-right focus:bg-white focus:border-[#5B1E2E] focus:ring-2 focus:ring-[#5B1E2E]/20 outline-none transition-all placeholder:text-gray-400"
                />
                <div className="absolute right-3 flex items-center gap-1.5 text-xs font-bold text-gray-600 pl-2 border-l border-gray-300">
                  <span>🇸🇦</span>
                  <span dir="ltr">+966</span>
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">رقم الجوال المسجل لدى مصرف الإنماء لاستلام رمز التأكيد</p>
            </div>



            {/* Terms and Conditions Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formState.termsAccepted}
                  onChange={(e) => setFormState({ ...formState, termsAccepted: e.target.checked })}
                  className="w-5 h-5 rounded-md border-gray-300 text-[#5B1E2E] focus:ring-[#5B1E2E] mt-0.5 cursor-pointer accent-[#5B1E2E]"
                />
                <span className="text-xs text-gray-700 leading-relaxed font-medium">
                  هل توافق على الشروط والأحكام الخاصة بمعالجة البيانات وربط الأجهزة الذكية وفق معايير البنك المركزي السعودي؟
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-gradient-to-r from-[#DFB15B] via-[#C5A059] to-[#B08A42] hover:from-[#C5A059] hover:to-[#9F7A35] text-white font-bold text-lg rounded-2xl shadow-lg shadow-[#DFB15B]/25 active:scale-[0.98] transition-all cursor-pointer"
              >
                {submitting ? 'جارِ الحفظ...' : 'متابعة'}
              </button>
            </div>
          </form>
        </div>

        {/* Watch Showcase below Form */}
        <div className="mt-8 flex flex-col items-center justify-center">
          <div className="relative w-44 h-44 rounded-full bg-gradient-to-b from-[#fbf2f4] to-[#f9f5f6] flex items-center justify-center p-3 border border-[#5B1E2E]/20 shadow-inner">
            <div className="w-36 h-36 rounded-full bg-white shadow-md flex items-center justify-center overflow-hidden border border-gray-100 relative">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#3A101C] to-[#5B1E2E] p-2 border border-[#DFB15B]/40 text-white flex flex-col justify-between">
                <div className="flex items-center justify-between text-[8px] text-[#DFB15B]">
                  <span>Pay</span>
                  <Wifi className="w-3 h-3 rotate-90" />
                </div>
                <div className="text-center my-1 flex flex-col items-center justify-center">
                  <img src={LOGO_SRC} alt="alinma bank" className="h-3.5 object-contain mb-0.5" />
                  <div className="text-[7px] text-gray-300">Mada / Visa</div>
                </div>
                <div className="w-full h-1 bg-[#DFB15B] rounded-full" />
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2 font-medium">تقنية الدفع الآمن المشفرة - مصرف الإنماء</p>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
