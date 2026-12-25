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
  Droplets,
  Zap,
  MapPin,
  FileText,
  Phone,
  ShieldCheck,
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

const SPACE_KEY_FEATURES = [
  { id: 'Separate Entrance', si: 'වෙනම ඇතුල්වීම' },
  { id: 'Attached Bathroom', si: 'යාබද නාන කාමරය' },
  { id: 'Wi-Fi Included', si: 'වයි-ෆයි (Wi-Fi) ඇත' },
  { id: 'Kitchen / Pantry Access', si: 'මුළුතැන්ගෙයි පහසුකම්' },
  { id: 'No Kids Around (Quiet)', si: 'කුඩා ළමුන් නැති නිස්කලංක පරිසරය' },
  { id: 'No Pets Allowed', si: 'සුරතල් සතුන් තහනම්' },
  { id: 'Pets Allowed', si: 'සුරතල් සතුන්ට අවසර ඇත' },
  { id: 'CCTV Security', si: 'CCTV ආරක්ෂාව' },
  { id: '24/7 Gate Access', si: 'ඕනෑම වේලාවක ඇතුල් විය හැක' },
  { id: 'No Smoking / Alcohol', si: 'දුම්පානය සහ මත්පැන් තහනම්' },
  { id: 'Furnished (Bed & Desk)', si: 'ඇඳ සහ මේසය ඇත' },
  { id: 'Tiled Floor & Ceiling Fan', si: 'ටයිල් සහ ෆෑන් ඇත' },
];

const STEP_LABELS = [
  'Category',
  'Location',
  'Details',
  'Features',
  'Title',
  'Photos',
  'Pricing',
  'Publish',
];

const TOTAL_STEPS = 8;

const INPUT_CLASS =
  'mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-[15px] font-medium text-[#14213D] placeholder:text-gray-400 transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10';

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
    minStayCount: 3,
    minStayUnit: 'Months',
    ownerName: '',
    ownerPhone: '',
  });

  const [specs, setSpecs] = useState({
    elecBillType: 'unit', // 'fixed' | 'unit' | 'free'
    elecMonthly: 1500,
    elecRate: 45,
    waterBillType: 'fixed', // 'fixed' | 'unit' | 'free'
    waterBill: 500,
    waterUnitRate: 40,
  });

  const [selectedFeatures, setSelectedFeatures] = useState([
    'Separate Entrance',
    'Attached Bathroom',
  ]);

  const activeCat = CATEGORIES.find((c) => c.id === form.category);
  const subTypeOptions = activeCat?.subTypes?.filter((o) => o !== 'All') || [];
  const availableCities = (CITIES_BY_DISTRICT[form.district] || []).filter(
    (c) => c !== 'All Cities'
  );

  const handleCategorySelect = (catId) => {
    const catObj = CATEGORIES.find((c) => c.id === catId);
    const firstSub = catObj?.subTypes?.find((o) => o !== 'All') || '';
    const isSpace = catId === 'spaces';

    setForm((prev) => ({
      ...prev,
      category: catId,
      subType: firstSub,
      rateType: isSpace ? 'month' : 'day',
      minStayCount: isSpace ? 3 : 1,
      minStayUnit: isSpace ? 'Months' : 'Days',
    }));

    setSpecs(
      isSpace
        ? {
            elecBillType: 'unit',
            elecMonthly: 1500,
            elecRate: 45,
            waterBillType: 'fixed',
            waterBill: 500,
            waterUnitRate: 40,
          }
        : {}
    );
    setSelectedFeatures(isSpace ? ['Separate Entrance', 'Attached Bathroom'] : []);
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

  const toggleFeature = (label) => {
    setSelectedFeatures((prev) => {
      let filtered = prev;
      if (label === 'No Pets Allowed') {
        filtered = prev.filter((item) => item !== 'Pets Allowed');
      } else if (label === 'Pets Allowed') {
        filtered = prev.filter((item) => item !== 'No Pets Allowed');
      }

      return filtered.includes(label)
        ? filtered.filter((item) => item !== label)
        : [...filtered, label];
    });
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
    if (step === 5) {
      if (!form.title.trim()) {
        setErrorMsg('කරුණාකර ඇඩ් එකට මාතෘකාවක් (Title) ලියන්න.');
        return;
      }
      if (!form.description.trim()) {
        setErrorMsg('කරුණාකර කෙටි විස්තරයක් (Description) ලියන්න.');
        return;
      }
    }
    if (step === 7 && (!form.price || Number(form.price) <= 0)) {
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

    const specLabels = [...selectedFeatures];
    activeCat?.radioGroups?.forEach((rg) => {
      if (specs[rg.key] && specs[rg.key] !== 'All') specLabels.push(specs[rg.key]);
    });
    activeCat?.checkboxFilters?.forEach((cb) => {
      if (specs[cb.key]) specLabels.push(cb.label);
    });

    const formattedMinStay = `${form.minStayCount} ${
      Number(form.minStayCount) === 1
        ? form.minStayUnit.replace(/s$/, '')
        : form.minStayUnit
    }`;

    const finalSpecs = {
      ...specs,
      minStayCount: Number(form.minStayCount),
      minStayUnit: form.minStayUnit,
      attachedBath:
        specs.attachedBath || selectedFeatures.includes('Attached Bathroom'),
      garbageDisposal:
        specs.garbageDisposal || selectedFeatures.includes('Garbage Disposal'),
    };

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
      minDuration: formattedMinStay,
      district: form.district,
      city: form.city.trim() || form.district,
      ownerName: form.ownerName.trim(),
      ownerPhone: form.ownerPhone.trim(),
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      availableNow: true,
      specs: finalSpecs,
      amenities: [...new Set(specLabels)],
      images: imageUrls,
    };

    const createdId = await onAddListing(newItem);
    setSubmitting(false);
    if (createdId) navigate(`/item/${createdId}`);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] px-4 py-6 pb-28 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-2xl">
        {/* Top Progress Header */}
        <div className="mb-5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1F4FD8] text-xs font-extrabold text-white">
                {step}
              </span>
              <span className="text-xs font-bold text-[#14213D] sm:text-sm">
                පියවර {step} / {TOTAL_STEPS} — {STEP_LABELS[step - 1]}
              </span>
            </div>
            <span className="rounded-full bg-[#1F4FD8]/10 px-2.5 py-1 text-xs font-extrabold text-[#1F4FD8]">
              {Math.round((step / TOTAL_STEPS) * 100)}%
            </span>
          </div>

          {/* 8-Segment Visual Step Bar */}
          <div className="mt-3 grid grid-cols-8 gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, idx) => {
              const stepNum = idx + 1;
              const isDone = stepNum < step;
              const isCurrent = stepNum === step;
              return (
                <div
                  key={stepNum}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'bg-[#1F4FD8]'
                      : isDone
                      ? 'bg-[#128C4A]'
                      : 'bg-gray-200'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Main Step Card */}
        <div className="rounded-3xl border border-gray-200/90 bg-white p-5 shadow-sm sm:p-8">
          {/* STEP 1: CATEGORY & SUB-TYPE */}
          {step === 1 && (
            <div>
              <span className="inline-block rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                Step 1 • Category
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                ඔබ රෙන්ට් එකට දෙන්නේ මොකක්ද?
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                What would you like to rent out? Tap one category below.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CATEGORIES.map((cat) => {
                  const Icon = ICON_MAP[cat.icon] || Home;
                  const selected = form.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategorySelect(cat.id)}
                      className={`group flex flex-col items-center rounded-2xl border-2 p-4 text-center transition active:scale-95 ${
                        selected
                          ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8] shadow-xs'
                          : 'border-gray-200/90 bg-[#F8FAFC] text-[#14213D] hover:border-gray-300 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                          selected
                            ? 'bg-[#1F4FD8] text-white'
                            : 'bg-white text-[#14213D] shadow-2xs'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="mt-2.5 text-sm font-extrabold">{cat.siName}</span>
                      <span className="text-[11px] font-medium text-[#86868B]">{cat.name}</span>
                    </button>
                  );
                })}
              </div>

              {subTypeOptions.length > 0 && (
                <div className="mt-6 rounded-2xl border border-gray-100 bg-[#F8FAFC] p-4">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#14213D]">
                    වර්ගය තෝරන්න (Select Sub-Type)
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {subTypeOptions.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, subType: st }))}
                        className={`h-10 rounded-full px-4 text-xs font-bold transition sm:text-sm ${
                          form.subType === st
                            ? 'bg-[#1F4FD8] text-white shadow-xs'
                            : 'border border-gray-200 bg-white text-[#14213D] hover:border-gray-300'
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
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                <MapPin className="h-3 w-3" /> Step 2 • Location
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                මෙය තියෙන්නේ කොහෙද?
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                Select the District, City, and a nearby famous landmark.
              </p>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      දිස්ත්‍රික්කය (District) *
                    </label>
                    <select
                      value={form.district}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      {DISTRICTS.filter((d) => d !== 'All Sri Lanka').map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      නගරය (City / Town) *
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                      className={INPUT_CLASS}
                    >
                      {availableCities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    ආසන්න ප්‍රසිද්ධ ස්ථානයක් (Nearby Landmark - Optional)
                  </label>
                  <input
                    type="text"
                    value={specs.landmark || ''}
                    onChange={(e) => setSpecs((prev) => ({ ...prev, landmark: e.target.value }))}
                    placeholder="උදා: 200m to Galle Road / Near Moratuwa Campus"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: BASIC SPECIFICATIONS */}
          {step === 3 && (
            <div>
              <span className="inline-block rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                Step 3 • Specifications
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                මූලික විස්තර තෝරන්න
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                Tap the options that best describe your rental.
              </p>

              <div className="mt-6 space-y-6">
                {activeCat?.radioGroups?.map((rg) => (
                  <div key={rg.key}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      {rg.label}
                    </label>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {rg.options
                        .filter((o) => o !== 'All')
                        .map((opt) => {
                          const isSelected = specs[rg.key] === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSpecs((prev) => ({ ...prev, [rg.key]: opt }))}
                              className={`flex h-12 items-center justify-between rounded-xl border-2 px-4 text-left text-sm font-bold transition ${
                                isSelected
                                  ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8]'
                                  : 'border-gray-200 bg-[#F8FAFC] text-[#14213D] hover:bg-white'
                              }`}
                            >
                              <span>{opt}</span>
                              {isSelected && <Check className="h-4 w-4 shrink-0" />}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                ))}

                {activeCat?.selectGroups?.map((sg) => (
                  <div key={sg.key}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      {sg.label}
                    </label>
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
                              className={`h-11 rounded-xl border-2 px-4 text-sm font-bold transition ${
                                isSelected
                                  ? 'border-[#1F4FD8] bg-[#1F4FD8]/5 text-[#1F4FD8]'
                                  : 'border-gray-200 bg-[#F8FAFC] text-[#14213D] hover:bg-white'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: KEY FEATURES & HOUSE RULES */}
          {step === 4 && (
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#128C4A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#128C4A]">
                <ShieldCheck className="h-3.5 w-3.5" /> Step 4 • Key Features
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                විශේෂ පහසුකම් සහ නීති (Key Features)
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                බෝඩිම් හොයන අය වැඩියෙන්ම බලන කරුණු ටික් කරන්න (Tap all that apply).
              </p>

              {form.category === 'spaces' ? (
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SPACE_KEY_FEATURES.map((feat) => {
                    const checked = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => toggleFeature(feat.id)}
                        className={`flex min-h-[54px] items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                          checked
                            ? 'border-[#128C4A] bg-emerald-50/70 text-[#14213D]'
                            : 'border-gray-200 bg-[#F8FAFC] text-[#14213D] hover:bg-white'
                        }`}
                      >
                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition ${
                            checked ? 'bg-[#128C4A] text-white' : 'border border-gray-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <span className="block text-[13px] font-bold leading-snug">
                            {feat.id}
                          </span>
                          <span className="block text-[11px] text-[#86868B]">{feat.si}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeCat?.checkboxFilters?.map((cb) => {
                    const checked = Boolean(specs[cb.key]);
                    return (
                      <button
                        key={cb.key}
                        type="button"
                        onClick={() =>
                          setSpecs((prev) => ({ ...prev, [cb.key]: !prev[cb.key] }))
                        }
                        className={`flex h-12 items-center gap-3 rounded-xl border-2 px-4 text-left text-sm font-bold transition ${
                          checked
                            ? 'border-[#128C4A] bg-emerald-50/70 text-[#128C4A]'
                            : 'border-gray-200 bg-[#F8FAFC] text-[#14213D] hover:bg-white'
                        }`}
                      >
                        <div
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                            checked ? 'bg-[#128C4A] text-white' : 'border border-gray-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <span>{cb.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: TITLE & DESCRIPTION */}
          {step === 5 && (
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                <FileText className="h-3 w-3" /> Step 5 • Title &amp; Details
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                ඇඩ් එකේ නම සහ විස්තරය ලියන්න
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                Write a clear title and a short description in Sinhala or English.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    ප්‍රධාන මාතෘකාව (Ad Title) *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="උදා: Furnished Boarding Room - Moratuwa"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    සිංහල උප මාතෘකාව (Sinhala Subtitle - Optional)
                  </label>
                  <input
                    type="text"
                    value={form.siTitle}
                    onChange={(e) => setForm((prev) => ({ ...prev, siTitle: e.target.value }))}
                    placeholder="උදා: මොරටුව කැම්පස් අසල බෝඩිම් කාමරය"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    සම්පූර්ණ විස්තරය (Description) *
                  </label>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="කාමරයේ හෝ භාණ්ඩයේ තත්ත්වය, නීති රීති සහ අනෙකුත් වැදගත් තොරතුරු මෙහි ලියන්න..."
                    className="mt-2 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] p-4 text-[15px] leading-relaxed text-[#14213D] placeholder:text-gray-400 transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: PHOTOS */}
          {step === 6 && (
            <div>
              <span className="inline-block rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                Step 6 • Photos
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                ඡායාරූප එකතු කරන්න (Photos)
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                පැහැදිලි ඡායාරූප 1 සිට 5 දක්වා තෝරන්න (Clear photos get 3x more calls).
              </p>

              <label className="mt-6 flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#1F4FD8]/40 bg-[#F8FAFC] p-6 text-center transition hover:border-[#1F4FD8] hover:bg-[#1F4FD8]/[0.02]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F4FD8]/10 text-[#1F4FD8]">
                  <Upload className="h-7 w-7" />
                </div>
                <span className="mt-3 text-base font-extrabold text-[#14213D]">
                  ෆොටෝ තෝරන්න මෙතන ඔබන්න
                </span>
                <span className="mt-1 text-xs text-[#86868B]">
                  Tap here to upload up to 5 photos from your phone (JPG, PNG)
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
                      className="relative aspect-square overflow-hidden rounded-2xl border border-gray-200 shadow-2xs"
                    >
                      <img src={src} alt="preview" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white transition hover:bg-black"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STEP 7: PRICING, MINIMUM STAY & ELECTRICITY/WATER BILLS */}
          {step === 7 && (
            <div>
              <span className="inline-block rounded-full bg-[#1F4FD8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F4FD8]">
                Step 7 • Pricing &amp; Bills
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                මිල ගණන් සහ බිල්පත් විස්තර
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                Enter rental rate, deposit, minimum stay, and electricity/water billing.
              </p>

              <div className="mt-6 space-y-5">
                {/* Rent + Rate Type */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      කුලී මුදල (Rent Rs.) *
                    </label>
                    <div className="relative mt-2">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-extrabold text-[#86868B]">
                        Rs.
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={form.price}
                        onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                        placeholder="12500"
                        className="h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] pl-11 pr-4 text-base font-extrabold text-[#14213D] transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      අය කරන කාලය (Per)
                    </label>
                    <select
                      value={form.rateType}
                      onChange={(e) => setForm((prev) => ({ ...prev, rateType: e.target.value }))}
                      className={INPUT_CLASS}
                    >
                      <option value="month">මසකට (per Month)</option>
                      <option value="day">දිනකට (per Day)</option>
                      <option value="week">සතියකට (per Week)</option>
                      <option value="hour">පැයකට (per Hour)</option>
                    </select>
                  </div>
                </div>

                {/* Deposit + Numeric Minimum Stay */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      අත්තිකාරම් / Key Money
                    </label>
                    <div className="relative mt-2">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-extrabold text-[#86868B]">
                        Rs.
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={form.deposit}
                        onChange={(e) => setForm((prev) => ({ ...prev, deposit: e.target.value }))}
                        placeholder="0"
                        className="h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] pl-11 pr-4 text-base font-bold text-[#14213D] transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                      අවම කාලය (Minimum Stay) *
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={form.minStayCount}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            minStayCount: Math.max(1, Number(e.target.value)),
                          }))
                        }
                        className="h-12 w-20 rounded-xl border border-gray-300 bg-[#F8FAFC] px-2 text-center text-base font-extrabold text-[#14213D] transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                      />
                      <select
                        value={form.minStayUnit}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, minStayUnit: e.target.value }))
                        }
                        className="h-12 flex-1 rounded-xl border border-gray-300 bg-[#F8FAFC] px-3 text-sm font-bold text-[#14213D] transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                      >
                        <option value="Months">මාස (Months)</option>
                        <option value="Days">දින (Days)</option>
                        <option value="Weeks">සති (Weeks)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Utilities Section for Spaces (Electricity & Water BOTH have Fixed / Per Unit / Free) */}
                {form.category === 'spaces' && (
                  <div className="space-y-4 pt-2">
                    {/* 1. ELECTRICITY BILL CARD */}
                    <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-4 sm:p-5">
                      <label className="flex items-center gap-2 text-sm font-extrabold text-[#14213D]">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                          <Zap className="h-4 w-4" />
                        </span>
                        විදුලි බිල අය කරන ආකාරය (Electricity Bill)
                      </label>

                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          { id: 'fixed', label: 'Fixed (මාසිකව)' },
                          { id: 'unit', label: 'Per Unit (යුනිට්)' },
                          { id: 'free', label: 'Free (නොමිලේ)' },
                        ].map((opt) => {
                          const active = (specs.elecBillType || 'unit') === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setSpecs((prev) => ({ ...prev, elecBillType: opt.id }))
                              }
                              className={`h-11 rounded-xl border text-xs font-bold transition ${
                                active
                                  ? 'border-[#1F4FD8] bg-[#1F4FD8] text-white shadow-xs'
                                  : 'border-gray-200 bg-white text-[#14213D] hover:border-gray-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {specs.elecBillType === 'fixed' && (
                        <div className="mt-3.5">
                          <label className="block text-xs font-bold text-[#14213D]">
                            මාසෙට විදුලි බිල (Monthly Electricity Fee Rs.)
                          </label>
                          <div className="relative mt-1.5">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#86868B]">
                              Rs.
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={specs.elecMonthly ?? 1500}
                              onChange={(e) =>
                                setSpecs((prev) => ({
                                  ...prev,
                                  elecMonthly: Number(e.target.value),
                                }))
                              }
                              placeholder="1500"
                              className="h-11 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 text-sm font-extrabold text-[#14213D] focus:border-[#1F4FD8] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {specs.elecBillType === 'unit' && (
                        <div className="mt-3.5">
                          <label className="block text-xs font-bold text-[#14213D]">
                            විදුලි ඒකකයක මිල (Price per Electricity Unit Rs.)
                          </label>
                          <div className="relative mt-1.5">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#86868B]">
                              Rs.
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={specs.elecRate ?? 45}
                              onChange={(e) =>
                                setSpecs((prev) => ({
                                  ...prev,
                                  elecRate: Number(e.target.value),
                                }))
                              }
                              placeholder="45"
                              className="h-11 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 text-sm font-extrabold text-[#14213D] focus:border-[#1F4FD8] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. WATER BILL CARD */}
                    <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-4 sm:p-5">
                      <label className="flex items-center gap-2 text-sm font-extrabold text-[#14213D]">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-[#1F4FD8]">
                          <Droplets className="h-4 w-4" />
                        </span>
                        වතුර බිල අය කරන ආකාරය (Water Bill)
                      </label>

                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          { id: 'fixed', label: 'Fixed (මාසිකව)' },
                          { id: 'unit', label: 'Per Unit (යුනිට්)' },
                          { id: 'free', label: 'Free (නොමිලේ)' },
                        ].map((opt) => {
                          const active = (specs.waterBillType || 'fixed') === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setSpecs((prev) => ({ ...prev, waterBillType: opt.id }))
                              }
                              className={`h-11 rounded-xl border text-xs font-bold transition ${
                                active
                                  ? 'border-[#1F4FD8] bg-[#1F4FD8] text-white shadow-xs'
                                  : 'border-gray-200 bg-white text-[#14213D] hover:border-gray-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {specs.waterBillType === 'fixed' && (
                        <div className="mt-3.5">
                          <label className="block text-xs font-bold text-[#14213D]">
                            මාසෙට වතුර බිල (Monthly Water Fee Rs.)
                          </label>
                          <div className="relative mt-1.5">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#86868B]">
                              Rs.
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={specs.waterBill ?? 500}
                              onChange={(e) =>
                                setSpecs((prev) => ({
                                  ...prev,
                                  waterBill: Number(e.target.value),
                                }))
                              }
                              placeholder="500"
                              className="h-11 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 text-sm font-extrabold text-[#14213D] focus:border-[#1F4FD8] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {specs.waterBillType === 'unit' && (
                        <div className="mt-3.5">
                          <label className="block text-xs font-bold text-[#14213D]">
                            වතුර යුනිට් 1ක මිල (Price per Water Unit Rs.)
                          </label>
                          <div className="relative mt-1.5">
                            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#86868B]">
                              Rs.
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={specs.waterUnitRate ?? 40}
                              onChange={(e) =>
                                setSpecs((prev) => ({
                                  ...prev,
                                  waterUnitRate: Number(e.target.value),
                                }))
                              }
                              placeholder="40"
                              className="h-11 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 text-sm font-extrabold text-[#14213D] focus:border-[#1F4FD8] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 8: CONTACT & PUBLISH */}
          {step === 8 && (
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#128C4A]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#128C4A]">
                <Phone className="h-3 w-3" /> Step 8 • Contact &amp; Publish
              </span>
              <h1 className="mt-2 text-xl font-extrabold text-[#14213D] sm:text-2xl">
                ඔබේ නම සහ දුරකථන අංකය
              </h1>
              <p className="mt-1 text-sm text-[#86868B]">
                ගැනුම්කරුවන්ට ඔබව සම්බන්ධ කරගත හැකි Call / WhatsApp අංකය ඇතුළත් කරන්න.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    ඔබේ නම (Your Name) *
                  </label>
                  <input
                    type="text"
                    value={form.ownerName}
                    onChange={(e) => setForm((prev) => ({ ...prev, ownerName: e.target.value }))}
                    placeholder="උදා: Mrs. Priyanthi Perera"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    දුරකථන / WhatsApp අංකය *
                  </label>
                  <input
                    type="tel"
                    value={form.ownerPhone}
                    onChange={(e) => setForm((prev) => ({ ...prev, ownerPhone: e.target.value }))}
                    placeholder="077 123 4567"
                    className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-[#F8FAFC] px-4 text-base font-extrabold tracking-wide text-[#14213D] transition focus:border-[#1F4FD8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1F4FD8]/10"
                  />
                </div>

                {/* Review Summary Card */}
                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-4 text-sm">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#86868B]">
                    Ad Summary • සාරාංශය
                  </p>
                  <p className="mt-1.5 text-base font-extrabold text-[#14213D]">{form.title}</p>
                  <p className="text-xs text-[#86868B]">
                    {form.subType} • {form.city}, {form.district}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gray-200/80 pt-3">
                    <span className="rounded-lg bg-[#1F4FD8]/10 px-2.5 py-1 text-xs font-extrabold text-[#1F4FD8]">
                      Rs. {Number(form.price || 0).toLocaleString()} / {form.rateType}
                    </span>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#14213D] shadow-2xs">
                      Min Stay: {form.minStayCount} {form.minStayUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Validation Error Banner */}
          {errorMsg && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
              {errorMsg}
            </div>
          )}

          {/* Bottom Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-5 text-sm font-bold text-[#14213D] transition hover:bg-gray-50 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>ආපසු (Back)</span>
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={validateAndNext}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#1F4FD8] px-7 text-sm font-bold text-white shadow-sm transition hover:bg-[#1F4FD8]/90 active:scale-95 sm:flex-initial"
              >
                <span>ඊළඟට (Next)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handlePublish}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#0F763E] active:scale-95 disabled:opacity-60 sm:flex-initial"
              >
                <CheckCircle2 className="h-5 w-5" />
                <span>{submitting ? 'පළ වෙමින් පවතී...' : 'ඇඩ් එක පළ කරන්න (Publish)'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}