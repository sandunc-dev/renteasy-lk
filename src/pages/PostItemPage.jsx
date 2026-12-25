import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Car,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Upload,
  X,
  Check,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { DISTRICTS, CITIES_BY_DISTRICT } from '../data/locations';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const ICON_MAP = {
  Home,
  Car,
  Camera,
  Wrench,
  Tent,
  Laptop,
  Sparkles,
};

const TOTAL_STEPS = 7;

export default function PostItemPage({ onAddListing }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [form, setForm] = useState({
    category: 'spaces',
    subType: 'Boarding Rooms',
    district: 'Colombo',
    city: 'Kottawa',
    title: '',
    siTitle: '',
    description: '',
    price: '',
    rateType: 'month',
    deposit: '',
    minDuration: '3 Months',
    ownerName: '',
    ownerPhone: '',
  });

  const [specs, setSpecs] = useState({
    elecRate: 45,
    waterBill: 500,
  });

  const activeCat = CATEGORIES.find((c) => c.id === form.category);
  const subTypeOptions = activeCat?.subTypes?.filter((o) => o !== 'All') || [];
  const availableCities = (CITIES_BY_DISTRICT[form.district] || []).filter(
    (c) => c !== 'All Cities'
  );

  const handleCategorySelect = (catId) => {
    const catObj = CATEGORIES.find((c) => c.id === catId);
    const firstSub = catObj?.subTypes?.find((o) => o !== 'All') || '';
    setForm((prev) => ({
      ...prev,
      category: catId,
      subType: firstSub,
      rateType: catId === 'spaces' ? 'month' : 'day',
      minDuration: catId === 'spaces' ? '3 Months' : '1 Day',
    }));
    setSpecs(catId === 'spaces' ? { elecRate: 45, waterBill: 500 } : {});
    setErrorMsg('');
  };

  const handleDistrictChange = (newDist) => {
    const cities = (CITIES_BY_DISTRICT[newDist] || []).filter((c) => c !== 'All Cities');
    setForm((prev) => ({
      ...prev,
      district: newDist,
      city: cities[0] || '',
    }));
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []).slice(0, 5);
    setFiles(selected);
    setPreviews(selected.map((file) => URL.createObjectURL(file)));
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const validateAndNext = () => {
    setErrorMsg('');
    if (step === 1 && !form.category) {
      setErrorMsg('කරුණාකර වර්ගයක් (Category) තෝරන්න.');
      return;
    }
    if (step === 2 && (!form.district || !form.city)) {
      setErrorMsg('කරුණාකර දිස්ත්‍රික්කය සහ නගරය තෝරන්න.');
      return;
    }
    if (step === 4) {
      if (!form.title.trim()) {
        setErrorMsg('කරුණාකර ඇඩ් එකට මාතෘකාවක් (Title) ලියන්න.');
        return;
      }
      if (!form.description.trim()) {
        setErrorMsg('කරුණාකර කෙටි විස්තරයක් (Description) ලියන්න.');
        return;
      }
    }
    if (step === 6 && (!form.price || Number(form.price) <= 0)) {
      setErrorMsg('කරුණාකර කුලී මුදල (Rental Price) ඇතුළත් කරන්න.');
      return;
    }

    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const uploadPhotos = async () => {
    if (!isSupabaseConfigured || files.length === 0) {
      return previews.length > 0
        ? previews
        : [
            'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
          ];
    }

    const uploadedUrls = [];
    for (const file of files) {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('listing-images')
        .upload(fileName, file);

      if (!error) {
        const { data } = supabase.storage.from('listing-images').getPublicUrl(fileName);
        if (data?.publicUrl) uploadedUrls.push(data.publicUrl);
      }
    }

    return uploadedUrls.length > 0
      ? uploadedUrls
      : [
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
        ];
  };

  const handlePublish = async () => {
    if (!form.ownerName.trim()) {
      setErrorMsg('කරුණාකර ඔබේ නම ඇතුළත් කරන්න.');
      return;
    }
    if (!form.ownerPhone.trim() || form.ownerPhone.replace(/\D/g, '').length < 9) {
      setErrorMsg('කරුණාකර නිවැරදි දුරකථන අංකයක් (07X XXXXXXX) ඇතුළත් කරන්න.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const imageUrls = await uploadPhotos();

    const specLabels = [];
    activeCat?.radioGroups?.forEach((rg) => {
      if (specs[rg.key] && specs[rg.key] !== 'All') specLabels.push(specs[rg.key]);
    });
    activeCat?.checkboxFilters?.forEach((cb) => {
      if (specs[cb.key]) specLabels.push(cb.label);
    });
    activeCat?.selectGroups?.forEach((sg) => {
      if (specs[sg.key] && specs[sg.key] !== 'All') {
        specLabels.push(`${sg.label}: ${specs[sg.key]}`);
      }
    });

    const newItem = {
      id: Date.now().toString(),
      title: form.title.trim(),
      siTitle: form.siTitle.trim(),
      category: form.category,
      subType: form.subType,
      description: form.description.trim(),
      price: Number(form.price) || 0,
      rateType: form.rateType,
      deposit: Number(form.deposit) || 0,
      minDuration: form.minDuration || '1 Day',
      district: form.district,
      city: form.city.trim() || form.district,
      ownerName: form.ownerName.trim(),
      ownerPhone: form.ownerPhone.trim(),
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      availableNow: true,
      specs,
      amenities: [...new Set(specLabels)],
      images: imageUrls,
    };

    const createdId = await onAddListing(newItem);
    setSubmitting(false);
    if (createdId) navigate(`/item/${createdId}`);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 pb-28 sm:px-6 sm:py-10">
      {/* Top Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-bold text-[#14213D]/70">
          <span>
            පියවර {step} / {TOTAL_STEPS} (Step {step} of {TOTAL_STEPS})
          </span>
          <span className="text-[#1F4FD8]">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-[#1F4FD8] transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Step Card */}
      <div className="rounded-3xl border border-gray-200/90 bg-white p-6 shadow-sm sm:p-8">
        {/* STEP 1: CATEGORY & SUB-TYPE */}
        {step === 1 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              1. ඔබ රෙන්ට් එකට දෙන්නේ මොකක්ද?
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              What would you like to rent out? Select one below.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const Icon = ICON_MAP[cat.icon] || Home;
                const selected = form.category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition active:scale-95 ${
                      selected
                        ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8]'
                        : 'border-gray-200 bg-white text-[#14213D] hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                    <span className="mt-2 text-sm font-bold">{cat.siName}</span>
                    <span className="text-xs text-[#86868B]">{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {subTypeOptions.length > 0 && (
              <div className="mt-6 border-t border-gray-100 pt-5">
                <label className="block text-sm font-bold text-[#14213D]">
                  වර්ගය තෝරන්න (Select Type):
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {subTypeOptions.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, subType: st }))}
                      className={`min-h-[44px] rounded-full px-4 text-sm font-semibold transition ${
                        form.subType === st
                          ? 'bg-[#1F4FD8] text-white'
                          : 'bg-[#F5F7FA] text-[#14213D] hover:bg-gray-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: LOCATION */}
        {step === 2 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              2. මෙය තියෙන්නේ කොහෙද?
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              Select the District, City, and a nearby famous place.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  දිස්ත්‍රික්කය (District) *
                </label>
                <select
                  value={form.district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base font-semibold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                >
                  {DISTRICTS.filter((d) => d !== 'All Sri Lanka').map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  නගරය (City / Town) *
                </label>
                <select
                  value={form.city}
                  onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base font-semibold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                >
                  {availableCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  ආසන්න ප්‍රසිද්ධ ස්ථානයක් (Nearby Landmark - Optional)
                </label>
                <input
                  type="text"
                  value={specs.landmark || ''}
                  onChange={(e) => setSpecs((prev) => ({ ...prev, landmark: e.target.value }))}
                  placeholder="උදා: 1 min to Esoft / Galle Road 200m"
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: KEY FEATURES & SPECIFICATIONS */}
        {step === 3 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              3. ඇතුළත් පහසුකම් තෝරන්න
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              Tap the features that apply. This helps renters find your ad easily.
            </p>

            <div className="mt-6 space-y-6">
              {activeCat?.radioGroups?.map((rg) => (
                <div key={rg.key}>
                  <label className="block text-sm font-bold text-[#14213D]">{rg.label}</label>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {rg.options
                      .filter((o) => o !== 'All')
                      .map((opt) => {
                        const isSelected = specs[rg.key] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSpecs((prev) => ({ ...prev, [rg.key]: opt }))}
                            className={`flex min-h-[48px] items-center justify-between rounded-2xl border-2 px-4 text-left text-sm font-semibold transition ${
                              isSelected
                                ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8]'
                                : 'border-gray-200 bg-white text-[#14213D]'
                            }`}
                          >
                            <span>{opt}</span>
                            {isSelected && <Check className="h-4 w-4" />}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}

              {activeCat?.selectGroups?.map((sg) => (
                <div key={sg.key}>
                  <label className="block text-sm font-bold text-[#14213D]">{sg.label}</label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {sg.options
                      .filter((o) => o !== 'All')
                      .map((opt) => {
                        const isSelected = specs[sg.key] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSpecs((prev) => ({ ...prev, [sg.key]: opt }))}
                            className={`min-h-[46px] rounded-2xl border-2 px-4 text-sm font-semibold transition ${
                              isSelected
                                ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8]'
                                : 'border-gray-200 bg-white text-[#14213D]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}

              {activeCat?.checkboxFilters?.length > 0 && (
                <div>
                  <label className="block text-sm font-bold text-[#14213D]">
                    අමතර පහසුකම් (Tap to select):
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeCat.checkboxFilters.map((cb) => {
                      const checked = Boolean(specs[cb.key]);
                      return (
                        <button
                          key={cb.key}
                          type="button"
                          onClick={() =>
                            setSpecs((prev) => ({ ...prev, [cb.key]: !prev[cb.key] }))
                          }
                          className={`flex min-h-[48px] items-center gap-3 rounded-2xl border-2 px-4 text-left text-sm font-semibold transition ${
                            checked
                              ? 'border-[#128C4A] bg-emerald-50/70 text-[#128C4A]'
                              : 'border-gray-200 bg-white text-[#14213D]'
                          }`}
                        >
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                              checked ? 'bg-[#128C4A] text-white' : 'border border-gray-300'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </div>
                          <span>{cb.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: TITLE & DESCRIPTION */}
        {step === 4 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              4. ඇඩ් එකේ නම සහ විස්තරය ලියන්න
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              Write a clear title and a short description in Sinhala or English.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  ප්‍රධාන මාතෘකාව (Ad Title) *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="උදා: Furnished Boarding Room - Moratuwa"
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  සිංහල උප මාතෘකාව (Optional)
                </label>
                <input
                  type="text"
                  value={form.siTitle}
                  onChange={(e) => setForm((prev) => ({ ...prev, siTitle: e.target.value }))}
                  placeholder="උදා: මොරටුව කැම්පස් අසල බෝඩිම් කාමරය"
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  සම්පූර්ණ විස්තරය (Description) *
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="කාමරයේ හෝ භාණ්ඩයේ තත්ත්වය, නීති රීති සහ අනෙකුත් වැදගත් තොරතුරු මෙහි ලියන්න..."
                  className="mt-2 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] p-4 text-base text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: PHOTOS */}
        {step === 5 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              5. ඡායාරූප එකතු කරන්න (Photos)
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              පැහැදිලි ඡායාරූප 1 සිට 5 දක්වා තෝරන්න (Clear photos get 3x more calls).
            </p>

            <label className="mt-6 flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#1F4FD8]/40 bg-[#F5F7FA] p-6 text-center transition hover:border-[#1F4FD8]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1F4FD8]/10 text-[#1F4FD8]">
                <Upload className="h-7 w-7" />
              </div>
              <span className="mt-3 text-base font-bold text-[#14213D]">
                ෆොටෝ තෝරන්න මෙතන ඔබන්න
              </span>
              <span className="mt-1 text-xs text-[#86868B]">
                Tap here to select up to 5 photos from your phone
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {previews.length > 0 && (
              <div className="mt-5 grid grid-cols-3 gap-3">
                {previews.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square overflow-hidden rounded-2xl border border-gray-200"
                  >
                    <img src={src} alt="preview" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 6: PRICING & UTILITIES */}
        {step === 6 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              6. මිල ගණන් සහ බිල්පත් විස්තර
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              Enter the rental price, refundable deposit (key money), and utility details.
            </p>

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-[#14213D]">
                    කුලී මුදල (Rent Rs.) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                    placeholder="12500"
                    className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-lg font-bold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#14213D]">
                    අය කරන කාලය (Per)
                  </label>
                  <select
                    value={form.rateType}
                    onChange={(e) => setForm((prev) => ({ ...prev, rateType: e.target.value }))}
                    className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base font-semibold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  >
                    <option value="month">මසකට (per Month)</option>
                    <option value="day">දිනකට (per Day)</option>
                    <option value="week">සතියකට (per Week)</option>
                    <option value="hour">පැයකට (per Hour)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-[#14213D]">
                    අත්තිකාරම් / Key Money (Rs.)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.deposit}
                    onChange={(e) => setForm((prev) => ({ ...prev, deposit: e.target.value }))}
                    placeholder="20000 (නැත්නම් 0)"
                    className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base font-semibold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#14213D]">
                    අවම කාලය (Minimum Stay)
                  </label>
                  <input
                    type="text"
                    value={form.minDuration}
                    onChange={(e) => setForm((prev) => ({ ...prev, minDuration: e.target.value }))}
                    placeholder="උදා: 3 Months / 1 Day"
                    className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {form.category === 'spaces' && (
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#F5F7FA] p-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#14213D]">
                      විදුලි ඒකකයක මිල (Rs./unit)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={specs.elecRate ?? 45}
                      onChange={(e) =>
                        setSpecs((prev) => ({ ...prev, elecRate: Number(e.target.value) }))
                      }
                      className="mt-1.5 h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-base font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#14213D]">
                      මාසික වතුර බිල (Rs./month)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={specs.waterBill ?? 500}
                      onChange={(e) =>
                        setSpecs((prev) => ({ ...prev, waterBill: Number(e.target.value) }))
                      }
                      className="mt-1.5 h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-base font-semibold"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 7: CONTACT & PUBLISH */}
        {step === 7 && (
          <div>
            <h1 className="text-xl font-extrabold text-[#14213D] sm:text-2xl">
              7. ඔබේ නම සහ දුරකථන අංකය
            </h1>
            <p className="mt-1 text-sm text-[#86868B]">
              ගැනුම්කරුවන්ට ඔබව සම්බන්ධ කරගත හැකි Call / WhatsApp අංකය ඇතුළත් කරන්න.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  ඔබේ නම (Your Name) *
                </label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => setForm((prev) => ({ ...prev, ownerName: e.target.value }))}
                  placeholder="උදා: Mrs. Priyanthi Perera"
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-base font-semibold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#14213D]">
                  දුරකථන / WhatsApp අංකය *
                </label>
                <input
                  type="tel"
                  value={form.ownerPhone}
                  onChange={(e) => setForm((prev) => ({ ...prev, ownerPhone: e.target.value }))}
                  placeholder="077 123 4567"
                  className="mt-2 h-13 w-full rounded-2xl border border-gray-300 bg-[#F5F7FA] px-4 text-lg font-bold text-[#14213D] focus:border-[#1F4FD8] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Quick Summary Box */}
              <div className="rounded-2xl bg-[#F5F7FA] p-4 text-sm">
                <p className="font-bold text-[#14213D]">සාරාංශය (Summary):</p>
                <p className="mt-1 text-[#14213D]/80">
                  <strong>{form.title}</strong> — {form.city}, {form.district}
                </p>
                <p className="mt-0.5 font-bold text-[#1F4FD8]">
                  Rs. {Number(form.price || 0).toLocaleString()} / {form.rateType}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Validation Error Banner */}
        {errorMsg && (
          <div className="mt-5 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Bottom Navigation Buttons (Large Touch Targets) */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 text-sm font-bold text-[#14213D] hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4" />
              ආපසු (Back)
            </button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS ? (
            <button
              type="button"
              onClick={validateAndNext}
              className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1F4FD8] px-8 text-base font-bold text-white shadow-sm hover:bg-[#1F4FD8]/90 sm:flex-initial"
            >
              <span>ඊළඟට (Next)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handlePublish}
              className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-8 text-base font-bold text-white shadow-md hover:bg-[#0F763E] disabled:opacity-60 sm:flex-initial"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>{submitting ? 'පළ වෙමින් පවතී...' : 'ඇඩ් එක පළ කරන්න (Publish)'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}