import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Heart, X } from 'lucide-react';
import type { Pet } from '../data/pets';

interface AdoptionModalProps {
  isOpen: boolean;
  selectedPet: Pet | null;
  allPets: Pet[];
  onClose: () => void;
}

interface InquiryRecord {
  id: string;
  petName: string;
  applicantName: string;
  phone: string;
  environment: string;
  note: string;
  createdAt: string;
}

const STORAGE_KEY = 'warmpaws_inquiries_v1';

export const AdoptionModal: React.FC<AdoptionModalProps> = ({
  isOpen,
  selectedPet,
  allPets,
  onClose,
}) => {
  const [petId, setPetId] = useState<string>('');
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [environment, setEnvironment] = useState('自有公寓（已裝設門窗防護）');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      setPetId(selectedPet ? selectedPet.id : allPets[0]?.id ?? '');
      setApplicantName('');
      setPhone('');
      setEnvironment('自有公寓（已裝設門窗防護）');
      setNote('');
      setErrorMsg('');
      setSubmittedRecord(null);
    }
  }, [isOpen, selectedPet, allPets]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const currentPet = allPets.find((p) => p.id === petId) ?? allPets[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('請填寫您的稱呼（至少兩個字）。');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/[\s-()]/g, '');
    if (digitsOnly.length < 8 || !/^\+?\d+$/.test(digitsOnly)) {
      setErrorMsg('請輸入有效的聯絡電話格式（例如 0912-345-678）。');
      return;
    }

    setErrorMsg('');
    const record: InquiryRecord = {
      id: `WP-${String(Math.floor(1000 + Math.random() * 9000))}`,
      petName: currentPet ? currentPet.name : '園區毛孩',
      applicantName: trimmedName,
      phone: trimmedPhone,
      environment,
      note: note.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: InquiryRecord[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage quota issues safely
    }

    setSubmittedRecord(record);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="adoption-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#EAE5DC] bg-white p-6 shadow-xl md:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉視窗"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5C554E] transition-colors duration-150 hover:bg-[#F5F2EC] hover:text-[#1F1C18]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {!submittedRecord ? (
              <>
                <div className="pr-8">
                  <p className="text-xs font-bold tracking-wide text-[#B8500B]">
                    預約認養見面
                  </p>
                  <h2
                    id="adoption-modal-title"
                    className="mt-1 text-xl font-extrabold text-[#1F1C18]"
                  >
                    {selectedPet
                      ? `我想認識 ${selectedPet.name}`
                      : '預約參觀毛孩暖暖窩'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5C554E]">
                    填寫聯絡資訊後，照護志工將於 24 小時內與您聯繫安排見面時間。
                  </p>
                </div>

                {currentPet && (
                  <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#EAE5DC] bg-[#FAF9F7] p-3">
                    <img
                      src={currentPet.photoUrl}
                      alt={currentPet.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1F1C18]">
                        {currentPet.name}
                      </p>
                      <p className="truncate text-xs text-[#5C554E] tabular-nums">
                        {currentPet.breed} · {currentPet.age} ·{' '}
                        {currentPet.gender}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  {!selectedPet && (
                    <div>
                      <label
                        htmlFor="pet-select"
                        className="mb-1.5 block text-xs font-bold text-[#1F1C18]"
                      >
                        想認識的毛孩
                      </label>
                      <select
                        id="pet-select"
                        value={petId}
                        onChange={(e) => setPetId(e.target.value)}
                        className="w-full rounded-xl border border-[#DDD6CB] bg-white px-3.5 py-2.5 text-sm text-[#1F1C18] focus:border-[#E86A17] focus:outline-none"
                      >
                        {allPets.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}（{p.breed} · {p.age}）
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="applicant-name"
                      className="mb-1.5 block text-xs font-bold text-[#1F1C18]"
                    >
                      您的稱呼 <span className="text-[#E86A17]">*</span>
                    </label>
                    <input
                      id="applicant-name"
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="例如：林小姐 / 陳先生"
                      className="w-full rounded-xl border border-[#DDD6CB] bg-white px-3.5 py-2.5 text-sm text-[#1F1C18] placeholder:text-[#9A9188] focus:border-[#E86A17] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-phone"
                      className="mb-1.5 block text-xs font-bold text-[#1F1C18]"
                    >
                      聯絡電話 <span className="text-[#E86A17]">*</span>
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="例如：0912-345-678"
                      className="w-full rounded-xl border border-[#DDD6CB] bg-white px-3.5 py-2.5 text-sm text-[#1F1C18] tabular-nums placeholder:text-[#9A9188] focus:border-[#E86A17] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-env"
                      className="mb-1.5 block text-xs font-bold text-[#1F1C18]"
                    >
                      居住環境
                    </label>
                    <select
                      id="applicant-env"
                      value={environment}
                      onChange={(e) => setEnvironment(e.target.value)}
                      className="w-full rounded-xl border border-[#DDD6CB] bg-white px-3.5 py-2.5 text-sm text-[#1F1C18] focus:border-[#E86A17] focus:outline-none"
                    >
                      <option value="自有公寓（已裝設門窗防護）">
                        自有公寓（已裝設門窗防護）
                      </option>
                      <option value="透天厝／有獨立院子">
                        透天厝／有獨立院子
                      </option>
                      <option value="租屋處（房東已同意飼養）">
                        租屋處（房東已同意飼養）
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-note"
                      className="mb-1.5 block text-xs font-bold text-[#1F1C18]"
                    >
                      飼養經驗或方便聯繫時段
                    </label>
                    <textarea
                      id="applicant-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="可簡述家中成員、過往飼養經驗或希望預約的星期與時間..."
                      className="w-full resize-none rounded-xl border border-[#DDD6CB] bg-white px-3.5 py-2.5 text-sm text-[#1F1C18] placeholder:text-[#9A9188] focus:border-[#E86A17] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E86A17] px-5 py-3 text-sm font-bold text-white transition-all duration-150 hover:bg-[#CF5B0E] active:scale-[0.98]"
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    送出認養預約
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-[#1F1C18]">
                  已收到您的認養預約
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C554E]">
                  親愛的{' '}
                  <strong className="text-[#1F1C18]">
                    {submittedRecord.applicantName}
                  </strong>
                  ，我們已登記您想認識「
                  <strong className="text-[#E86A17]">
                    {submittedRecord.petName}
                  </strong>
                  」的預約，志工將撥打{' '}
                  <span className="tabular-nums">{submittedRecord.phone}</span>{' '}
                  與您確認見面時段。
                </p>

                <div className="mt-5 rounded-xl border border-[#EAE5DC] bg-[#FAF9F7] px-4 py-3 text-left text-xs text-[#5C554E]">
                  <p>
                    預約編號：
                    <span className="font-bold text-[#1F1C18] tabular-nums">
                      {submittedRecord.id}
                    </span>
                  </p>
                  <p className="mt-1">居住型態：{submittedRecord.environment}</p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full cursor-pointer rounded-xl bg-[#1F1C18] px-5 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#38332C]"
                >
                  回到毛孩列表
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
