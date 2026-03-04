"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  type: string;
  message: string;
};

const inquiryTypes = [
  { value: "drawing", label: "도면 요청 (PDF/CAD)" },
  { value: "quote", label: "견적 문의" },
  { value: "tech", label: "기술 상담" },
  { value: "sample", label: "샘플 요청" },
  { value: "other", label: "기타 문의" },
];

export default function TechnicalSupport() {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    phone: "",
    email: "",
    type: "drawing",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="support"
      data-theme="light"
      className="relative min-h-screen bg-white flex flex-col items-center justify-center py-24 px-6"
    >
      <div className="max-w-5xl w-full mx-auto">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-black/40 text-xs tracking-[0.3em] uppercase mb-6">Technical Support</p>
          <h2 className="text-5xl sm:text-6xl font-bold text-black leading-tight mb-4">
            기술 문의
          </h2>
          <p className="text-black/50 text-lg leading-relaxed">
            도면 요청, 견적, 기술 상담. 전문 엔지니어가 직접 답변합니다.
          </p>
        </div>

        {submitted ? (
          <div className="flex flex-col items-start gap-4 py-20 border-t border-black/10">
            <CheckCircle2 size={40} className="text-black" />
            <h3 className="text-black font-bold text-2xl">문의가 접수되었습니다</h3>
            <p className="text-black/50">영업일 기준 4시간 이내에 연락드리겠습니다.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-black/40 text-sm hover:text-black transition-colors border-b border-black/20 pb-0.5"
            >
              새 문의 작성
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="border-t border-black/10 pt-12 space-y-0">
            {/* Fields */}
            {[
              { name: "name", label: "성함", type: "text", placeholder: "홍길동", required: true },
              { name: "company", label: "회사명", type: "text", placeholder: "(주)제조기업", required: true },
              { name: "phone", label: "연락처", type: "tel", placeholder: "010-0000-0000", required: true },
              { name: "email", label: "이메일", type: "email", placeholder: "example@company.com", required: false },
            ].map((field) => (
              <div
                key={field.name}
                className="flex items-baseline gap-8 py-5 border-b border-black/10 group"
              >
                <label className="text-black/40 text-sm w-24 shrink-0 group-focus-within:text-black transition-colors">
                  {field.label}
                  {field.required && <span className="text-black ml-0.5">*</span>}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  required={field.required}
                  value={(form as Record<string, string>)[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="flex-1 bg-transparent text-black text-base placeholder:text-black/20 outline-none border-none"
                />
              </div>
            ))}

            {/* Type select */}
            <div className="flex items-baseline gap-8 py-5 border-b border-black/10">
              <label className="text-black/40 text-sm w-24 shrink-0">
                문의 유형<span className="text-black ml-0.5">*</span>
              </label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="flex-1 bg-transparent text-black text-base outline-none border-none appearance-none cursor-pointer"
              >
                {inquiryTypes.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="flex items-start gap-8 py-5 border-b border-black/10">
              <label className="text-black/40 text-sm w-24 shrink-0 mt-1">
                내용<span className="text-black ml-0.5">*</span>
              </label>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="제품 모델명, 수량, 적용 환경 등을 작성해 주세요"
                className="flex-1 bg-transparent text-black text-base placeholder:text-black/20 outline-none border-none resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-8 flex items-center justify-between">
              <p className="text-black/30 text-xs">수집 정보는 문의 목적으로만 사용됩니다.</p>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 bg-black text-white font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-black/80 disabled:opacity-40 transition-colors group"
              >
                {loading ? "전송 중..." : (
                  <>
                    문의 전송
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
