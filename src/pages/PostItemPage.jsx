import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle2, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { DISTRICTS, CITIES_BY_DISTRICT } from '../data/locations';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

export default function PostItemPage({ onAddListing }) {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const [form, setForm] = useState({
    title: '',
    siTitle: '',
    category: 'spaces',
    subType: 'Boarding Rooms',
    description: '',
    price: '',
    rateType: 'month',
    deposit: '',
    minDuration: '1 Month',
    district: 'Colombo',
    city: 'Kottawa',
    ownerName: '',
    ownerPhone: '',
    amenitiesText: '',
  });

  const [specs, setSpecs] = useState({});

  const activeCat = CATEGORIES.find((c) => c.id === form.category);
  const subTypeOptions = activeCat?.subTypes?.filter((o) => o !== 'All') || [];
  const availableCities = (CITIES_BY_DISTRICT[form.district] || []).filter((c) => c !== 'All Cities');

  const handleCategoryChange = (newCatId) => {
    const catObj = CATEGORIES.find((c) => c.id === newCatId);
    const firstSub = catObj?.subTypes?.find((o) => o !== 'All') || '';
    setForm((prev) => ({
      ...prev,
      category: newCatId,
      subType: firstSub,
      rateType: newCatId === 'spaces' ? 'month' : 'day',
    }));
    setSpecs({});
  };

  const handleDistrictChange = (newDist) => {
    const cities = (CITIES_BY_DISTRICT[newDist] || []).filter((c) => c !== 'All Cities');
    setForm((prev) => ({
      ...prev,
      district: newDist,
      city: cities[0] || '',
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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

  const uploadPhotos = async () => {
    if (!isSupabaseConfigured || files.length === 0) {
      return previews.length > 0
        ? previews
        : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'];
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
      : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80'];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const imageUrls = await uploadPhotos();

    // Build readable amenities list from selected specs + manual text
    const specLabels = [];
    activeCat?.radioGroups?.forEach((rg) => {
      if (specs[rg.key] && specs[rg.key] !== 'All') specLabels.push(specs[rg.key]);
    });
    activeCat?.checkboxFilters?.forEach((cb) => {
      if (specs[cb.key]) specLabels.push(cb.label);
    });
    activeCat?.selectGroups?.forEach((sg) => {
      if (specs[sg.key] && specs[sg.key] !== 'All') specLabels.push(`${sg.label}: ${specs[sg.key]}`);
    });

    const manualAmenities = form.amenitiesText
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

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
      ownerName: form.ownerName.trim() || 'Verified Owner',
      ownerPhone: form.ownerPhone.trim(),
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      availableNow: true,
      specs,
      amenities: [...new Set([...specLabels, ...manualAmenities])],
      images: imageUrls,
    };

    const createdId = await onAddListing(newItem);
    setSubmitting(false);
    if (createdId) navigate(`/item/${createdId}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 pb-24 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-3xl">
          Post a Rental Item
        </h1>
        <p className="mt-1 text-sm text-[#86868B]">
          අලුත් අයිටම් එකක් හෝ බෝඩිම් කාමරයක් රෙන්ට් එකට දාන්න
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left Column */}
        <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#1D1D1F]">1. Category & Specifications</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Category *</label>
              <select
                value={form.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Sub-Type</label>
              <select
                name="subType"
                value={form.subType}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              >
                {subTypeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dynamic Category Specifications (Matches Filter Fields) */}
          {activeCat && (
            <div className="space-y-3 rounded-2xl bg-[#F5F5F7] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                {activeCat.name} Filter Details
              </p>

              {activeCat.radioGroups?.map((rg) => (
                <div key={rg.key}>
                  <label className="block text-xs font-medium text-[#1D1D1F]">{rg.label}</label>
                  <select
                    value={specs[rg.key] || ''}
                    onChange={(e) => setSpecs((prev) => ({ ...prev, [rg.key]: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:border-[#0071E3] focus:outline-none"
                  >
                    <option value="">Select {rg.label}</option>
                    {rg.options
                      .filter((o) => o !== 'All')
                      .map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                  </select>
                </div>
              ))}

              {activeCat.selectGroups?.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5">
                  {activeCat.selectGroups.map((sg) => (
                    <div key={sg.key}>
                      <label className="block text-xs font-medium text-[#1D1D1F]">{sg.label}</label>
                      <select
                        value={specs[sg.key] || ''}
                        onChange={(e) => setSpecs((prev) => ({ ...prev, [sg.key]: e.target.value }))}
                        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs focus:border-[#0071E3] focus:outline-none"
                      >
                        <option value="">Select {sg.label}</option>
                        {sg.options
                          .filter((o) => o !== 'All')
                          .map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {activeCat.checkboxFilters?.length > 0 && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {activeCat.checkboxFilters.map((cb) => (
                    <label key={cb.key} className="flex cursor-pointer items-center gap-2 text-xs text-[#1D1D1F]">
                      <input
                        type="checkbox"
                        checked={Boolean(specs[cb.key])}
                        onChange={(e) =>
                          setSpecs((prev) => ({ ...prev, [cb.key]: e.target.checked }))
                        }
                        className="h-3.5 w-3.5 rounded accent-[#0071E3]"
                      />
                      <span>{cb.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Item Title *</label>
            <input
              type="text"
              name="title"
              required
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Furnished Boarding Room - Moratuwa"
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Description / විස්තරය *</label>
            <textarea
              name="description"
              required
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe condition, rules, included items, and availability..."
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Photo Picker */}
          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Upload Photos (Max 5)</label>
            <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-[#F5F5F7] p-4 text-center transition hover:border-[#0071E3]">
              <Upload className="h-5 w-5 text-[#0071E3]" />
              <span className="mt-1 text-xs font-medium text-[#1D1D1F]">
                Select photos from phone or PC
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
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {previews.map((src, idx) => (
                  <div key={idx} className="relative overflow-hidden rounded-xl border border-gray-200">
                    <img src={src} alt="preview" className="h-14 w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      className="absolute right-1 top-1 rounded-full bg-black/60 p-0.5 text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#1D1D1F]">2. Location, Pricing & Contact</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">District *</label>
              <select
                value={form.district}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              >
                {DISTRICTS.filter((d) => d !== 'All Sri Lanka').map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">City *</label>
              <select
                name="city"
                value={form.city}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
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
            <label className="block text-xs font-medium text-[#1D1D1F]">
              Nearby Landmark / Short Highlight (Optional)
            </label>
            <input
              type="text"
              value={specs.landmark || ''}
              onChange={(e) => setSpecs((prev) => ({ ...prev, landmark: e.target.value }))}
              placeholder="e.g. 1 min to Katubedda Esoft / Near Station"
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>
          {form.category === 'spaces' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#1D1D1F]">
                  Electricity Rate (Rs./unit)
                </label>
                <input
                  type="number"
                  min="0"
                  value={specs.elecRate ?? 45}
                  onChange={(e) =>
                    setSpecs((prev) => ({ ...prev, elecRate: Number(e.target.value) }))
                  }
                  placeholder="45"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1D1D1F]">
                  Water Bill (Rs./month)
                </label>
                <input
                  type="number"
                  min="0"
                  value={specs.waterBill ?? 500}
                  onChange={(e) =>
                    setSpecs((prev) => ({ ...prev, waterBill: Number(e.target.value) }))
                  }
                  placeholder="500 (0 = Free)"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Rental Rate (Rs.) *</label>
              <input
                type="number"
                name="price"
                required
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="12500"
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Per</label>
              <select
                name="rateType"
                value={form.rateType}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              >
                <option value="hour">per Hour</option>
                <option value="day">per Day</option>
                <option value="week">per Week</option>
                <option value="month">per Month</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Security Deposit (Rs.)</label>
              <input
                type="number"
                name="deposit"
                min="0"
                value={form.deposit}
                onChange={handleChange}
                placeholder="20000"
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#1D1D1F]">Min Duration</label>
              <input
                type="text"
                name="minDuration"
                value={form.minDuration}
                onChange={handleChange}
                placeholder="e.g. 1 Day / 3 Months"
                className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Extra Features (Optional)</label>
            <input
              type="text"
              name="amenitiesText"
              value={form.amenitiesText}
              onChange={handleChange}
              placeholder="e.g. Wi-Fi, Study Desk, CCTV"
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Your Name *</label>
            <input
              type="text"
              name="ownerName"
              required
              value={form.ownerName}
              onChange={handleChange}
              placeholder="e.g. Sandun Chathuranga"
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1D1D1F]">Phone / WhatsApp Number *</label>
            <input
              type="tel"
              name="ownerPhone"
              required
              value={form.ownerPhone}
              onChange={handleChange}
              placeholder="0771234567"
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-[#F5F5F7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0077ED] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting ? 'Publishing...' : 'Publish Listing / පළ කරන්න'}
          </button>
        </div>
      </form>
    </div>
  );
}