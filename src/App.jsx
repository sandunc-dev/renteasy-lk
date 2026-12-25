import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import MobileBottomNav from './components/layout/MobileBottomNav';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ItemDetailPage from './pages/ItemDetailPage';
import PostItemPage from './pages/PostItemPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import Loader from './components/common/Loader';
import ScrollToTop from './components/common/ScrollToTop';
import InstallPrompt from './components/common/InstallPrompt';
import { SEED_LISTINGS } from './data/seedData';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';
import PublicProfilePage from './pages/PublicProfilePage';

const mapFromDb = (row) => ({
  id: row.id,
  title: row.title,
  siTitle: row.si_title,
  category: row.category,
  subType: row.sub_type,
  description: row.description,
  price: Number(row.price),
  rateType: row.rate_type,
  deposit: Number(row.deposit || 0),
  minDuration: row.min_duration,
  district: row.district,
  city: row.city,
  ownerName: row.owner_name,
  ownerPhone: row.owner_phone,
  rating: Number(row.rating || 5.0),
  reviewsCount: row.reviews_count || 1,
  verified: row.verified ?? true,
  availableNow: row.available_now ?? true,
  specs: row.specs || {},
  amenities: row.amenities || [],
  images: row.images || [],
});

export default function App() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('rentall_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('rentall_saved', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        if (!isSupabaseConfigured) {
          const local = localStorage.getItem('rentall_listings');
          if (active) {
            setListings(local ? JSON.parse(local) : SEED_LISTINGS);
            setLoading(false);
          }
          return;
        }

        const queryPromise = supabase
          .from('listings')
          .select('*')
          .order('created_at', { ascending: false });

        const timeoutPromise = new Promise((resolve) =>
          setTimeout(() => resolve({ data: null, error: new Error('Timeout') }), 4000)
        );

        const result = await Promise.race([queryPromise, timeoutPromise]);

        if (!active) return;

        if (result && !result.error && Array.isArray(result.data)) {
          const dbItems = result.data.map(mapFromDb);
          setListings([...dbItems, ...SEED_LISTINGS]);
        } else {
          setListings(SEED_LISTINGS);
        }
      } catch (err) {
        console.error('Error loading listings:', err);
        if (active) setListings(SEED_LISTINGS);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddListing = async (newItem) => {
    if (!isSupabaseConfigured) {
      const updated = [newItem, ...listings];
      setListings(updated);
      localStorage.setItem('rentall_listings', JSON.stringify(updated));
      return newItem.id;
    }

    const { data, error } = await supabase
      .from('listings')
      .insert([
        {
          title: newItem.title,
          si_title: newItem.siTitle,
          category: newItem.category,
          sub_type: newItem.subType,
          description: newItem.description,
          price: newItem.price,
          rate_type: newItem.rateType,
          deposit: newItem.deposit,
          min_duration: newItem.minDuration,
          district: newItem.district,
          city: newItem.city,
          owner_name: newItem.ownerName,
          owner_phone: newItem.ownerPhone,
          specs: newItem.specs || {},
          amenities: newItem.amenities,
          images: newItem.images,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      const mapped = mapFromDb(data);
      setListings((prev) => [mapped, ...prev]);
      return mapped.id;
    }

    alert('Error saving listing: ' + (error?.message || 'Unknown error'));
    return null;
  };

  const handleDeleteListing = async (id) => {
    if (isSupabaseConfigured) {
      await supabase.from('listings').delete().eq('id', id);
    }
    setListings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#F5F5F7] text-[#1D1D1F]">
        <Navbar />

        <main className="flex-1">
          {loading ? (
            <Loader />
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    listings={listings}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                  />
                }
              />
              <Route
                path="/explore"
                element={
                  <ExplorePage
                    listings={listings}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                  />
                }
              />
              <Route
                path="/item/:id"
                element={
                  <ItemDetailPage
                    listings={listings}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                  />
                }
              />
              <Route
                path="/post"
                element={<PostItemPage onAddListing={handleAddListing} />}
              />
              <Route
                path="/profile"
                element={
                  <ProfilePage
                    listings={listings}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onDeleteListing={handleDeleteListing}
                  />
                }
              />
              <Route
                path="/user/:slug"
                element={
                  <PublicProfilePage
                    listings={listings}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                  />
                }
              />
              <Route path="/auth" element={<AuthPage />} />
              <Route
                path="/admin"
                element={
                  <AdminDashboard
                    listings={listings}
                    onDeleteListing={handleDeleteListing}
                  />
                }
              />
            </Routes>
            
          )}
        </main>

        <Footer />
        <MobileBottomNav />
        <InstallPrompt />
      </div>
    </BrowserRouter>
  );
}