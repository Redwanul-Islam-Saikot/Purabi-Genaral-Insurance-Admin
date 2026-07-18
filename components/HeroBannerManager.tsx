'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Plus, Loader2, Trash2, X, Upload, Eye, Save, Edit2 } from 'lucide-react';

const CLOUDINARY_CLOUD_NAME = "bylxfdh4"; 
const CLOUDINARY_UPLOAD_PRESET = "purabi-insurance"; 

interface HeroData {
  _id?: string;
  tagline: string;
  title: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  videoUrl: string;
}

export default function HeroBannerManager() {
  const [heroes, setHeroes] = useState<HeroData[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null); 
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialFormState = {
    tagline: 'Protecting Value Through Innovation',
    title: 'Leading Insurance Solutions for Your Peace of Mind',
    description: 'Purabi General Insurance Company Limited (PGICL), established in 1988, is a leading insurer in Bangladesh, providing comprehensive asset protection for corporate organizations.',
    imageUrl: '',
    ctaText: 'DISCOVER MORE',
    ctaLink: '#',
    videoUrl: 'https://www.youtube.com/watch?v=...'
  };

  const [formData, setFormData] = useState<HeroData>(initialFormState);

  // 🔄 READ: ডাটাবেজ থেকে ডাটা লোড করা
  const fetchHeroes = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hero-banner');
      if (!res.ok) throw new Error("Failed to fetch data from server");
      
      const json = await res.json();
      if (json.success) {
        const mappedData = (json.data || []).map((item: any) => ({
          ...item,
          tagline: item.subtitle || item.tagline || ''
        }));
        setHeroes(mappedData);
      }
    } catch (err: any) {
      console.error("Error fetching heroes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeroes();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const uploadToCloudinary = async (file: File): Promise<string> => {
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: 'POST',
      body: uploadData,
    });

    if (!res.ok) {
      const errorJson = await res.json();
      throw new Error(errorJson.error?.message || "Cloudinary Upload Failed");
    }

    const json = await res.json();
    return json.secure_url;
  };

  // 📝 CREATE & UPDATE: ডাটা সেভ বা আপডেট করা
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let finalImageUrl = formData.imageUrl;

      if (selectedFile) {
        finalImageUrl = await uploadToCloudinary(selectedFile);
      } else if (!finalImageUrl) {
        alert("Please upload a background image asset!");
        setSubmitting(false);
        return;
      }

      const payload = {
        subtitle: formData.tagline,
        title: formData.title,
        description: formData.description,
        imageUrl: finalImageUrl,
        ctaText: formData.ctaText,
        ctaLink: formData.ctaLink,
        videoUrl: formData.videoUrl
      };

      const url = editingId ? `/api/hero-banner/${editingId}` : '/api/hero-banner';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Server responded with an error status");
      }

      const json = await res.json();
      if (json.success) {
        closeModal();
        fetchHeroes();
        alert(editingId ? "Hero Banner updated successfully!" : "Hero Banner saved successfully!");
      } else {
        alert(json.message || "Failed to save data");
      }
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // 🗑️ DELETE: ডাটা রিমুভ করা
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this hero banner?")) return;

    try {
      const res = await fetch(`/api/hero-banner/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to delete item from server");
      }

      const json = await res.json();
      if (json.success) {
        alert("Deleted successfully!");
        fetchHeroes();
      } else {
        alert(json.message || "Delete failed");
      }
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  const handleEditOpen = (hero: HeroData) => {
    setEditingId(hero._id || null);
    setFormData({
      tagline: hero.tagline,
      title: hero.title,
      description: hero.description,
      imageUrl: hero.imageUrl,
      ctaText: hero.ctaText,
      ctaLink: hero.ctaLink,
      videoUrl: hero.videoUrl || ''
    });
    setPreviewUrl(hero.imageUrl);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setSelectedFile(null);
    setPreviewUrl('');
    setFormData(initialFormState);
  };

  return (
    <div className="space-y-6 p-6 bg-slate-50 min-h-screen">
      
      {/* টপ সেকশন বার */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Hero Banners ({heroes.length})</h1>
          <p className="text-xs text-slate-500 mt-1">Manage content, background graphic assets, and action links for the main landing page.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-[#6b0d37] hover:bg-[#52092b] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm"
        >
          <Plus size={16} /> Add Hero Banner
        </button>
      </div>

      {/* পপআপ মডাল ফর্ম (CRUD ক্রিয়েট ও এডিটের জন্য) */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-5xl shadow-2xl border border-slate-100 flex flex-col lg:flex-row overflow-hidden max-h-[90vh]">
            
            {/* ফর্ম ইনপুট সেকশন */}
            <form onSubmit={handleSubmit} className="flex-1 p-6 md:p-8 overflow-y-auto space-y-5">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {editingId ? "✏️ Edit Hero Configuration" : "✨ Create New Hero Configuration"}
                  </h2>
                </div>
                <button type="button" onClick={closeModal} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 cursor-pointer">
                  <X size={20} />
                </button>
              </div>

              {/* লাইন ১: ট্যাগলাইন এবং ইমেজ আপলোড */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Slider Tagline</label>
                  <input 
                    type="text" required value={formData.tagline}
                    onChange={(e) => setFormData({...formData, tagline: e.target.value})}
                    placeholder="e.g. Protecting Value Through Innovation"
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Background Image File</label>
                  <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                  <button
                    type="button" onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 border border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold text-xs p-3 rounded-lg cursor-pointer"
                  >
                    <Upload size={14} />
                    {selectedFile ? `Selected: ${selectedFile.name.substring(0, 18)}...` : 'Choose Image Asset'}
                  </button>
                </div>
              </div>

              {/* লাইন ২: মেইন হেডলাইন টাইটেল */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Main Title / Headline</label>
                <input 
                  type="text" required value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Leading Insurance Solutions for Your Peace of Mind"
                  className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none"
                />
              </div>

              {/* লাইন ৩: মেইন ডেসক্রিপশন */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Main Description / Paragraph Text</label>
                <textarea 
                  rows={4} required value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Provide a descriptive summary sentence..."
                  className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none resize-none"
                />
              </div>

              {/* লাইন ৪: অ্যাকশন বাটনসমূহ এবং লিঙ্কসমূহ */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">CTA Button Text</label>
                  <input 
                    type="text" required value={formData.ctaText} 
                    onChange={(e) => setFormData({...formData, ctaText: e.target.value})} 
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">CTA Redirect Link</label>
                  <input 
                    type="text" required value={formData.ctaLink} 
                    onChange={(e) => setFormData({...formData, ctaLink: e.target.value})} 
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Watch Video URL</label>
                  <input 
                    type="text" value={formData.videoUrl} 
                    onChange={(e) => setFormData({...formData, videoUrl: e.target.value})} 
                    placeholder="https://youtube.com/..."
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg text-slate-700 bg-slate-50 focus:border-purple-500 outline-none" 
                  />
                </div>
              </div>

              {/* অ্যাকশন সাবমিট বাটন */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="submit" disabled={submitting}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-3 rounded-lg cursor-pointer transition-colors"
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  {editingId ? "Update Node" : "Save Changes"}
                </button>
                <button type="button" onClick={closeModal} className="bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold text-xs px-5 py-3 rounded-lg cursor-pointer transition-colors">
                  Cancel
                </button>
              </div>
            </form>

            {/* অ্যাডমিন প্যানেল রিয়েলটাইম প্রিভিউ সাইড প্যানেল */}
            <div className="w-full lg:w-[380px] bg-slate-900 p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col overflow-y-auto text-white">
              <h4 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4 flex items-center gap-1.5"><Eye size={12} /> Live Preview Screen</h4>
              
              <div 
                className="w-full rounded-xl p-5 min-h-[220px] bg-cover bg-center text-white flex flex-col justify-center relative overflow-hidden shadow-inner border border-slate-800"
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url(${previewUrl || formData.imageUrl || 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40'})` }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-[1px] bg-slate-300"></span>
                  <p className="text-[8px] font-bold text-slate-300 uppercase truncate max-w-full">{formData.tagline || 'Tagline text'}</p>
                </div>
                <h3 className="text-[11px] font-black tracking-tight leading-tight uppercase text-white mt-2 line-clamp-3">{formData.title || 'Headline title'}</h3>
                <p className="text-[9px] text-slate-400 font-medium line-clamp-3 mt-1.5 leading-relaxed">{formData.description}</p>
                
                <div className="flex items-center gap-3 mt-3">
                  <div className="bg-[#b33925] text-white font-bold text-[8px] px-3 py-1.5 rounded">{formData.ctaText || 'CTA BUTTON'}</div>
                  {formData.videoUrl && <div className="text-white font-bold text-[8px] flex items-center gap-1">▶ WATCH VIDEO</div>}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* অ্যাডমিন ড্যাশবোর্ড গ্রিড ভিউ (সেভ করা ডেটাগুলো দেখাবে) */}
      {loading ? (
        <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold py-8">
          <Loader2 className="animate-spin" size={18} /> Loading active config nodes...
        </div>
      ) : heroes.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-xl">
          <p className="text-slate-400 text-sm font-medium">No Hero Banners configured yet. Click 'Add Hero Banner' to provision.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {heroes.map((hero) => (
            <div key={hero._id} className="bg-white rounded-xl overflow-hidden border border-slate-200 flex flex-col shadow-xs hover:shadow-md transition-shadow">
              
              {/* ব্যানার গ্রাফিক্স এসেট কার্ড ইমেজ */}
              <div className="relative h-44 w-full bg-slate-100 border-b border-slate-100">
                {hero.imageUrl ? (
                  <img src={hero.imageUrl} alt={hero.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">No Asset Cloud Image</div>
                )}
                <span className="absolute bottom-2 left-2 bg-slate-900/70 text-white text-[9px] font-semibold px-2 py-0.5 rounded backdrop-blur-xs">
                  {hero.tagline ? hero.tagline.substring(0, 25) + '...' : 'No Tagline'}
                </span>
              </div>

              {/* কার্ড টেক্সট এরিয়া */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{hero.title}</h3>
                  <p className="text-xs text-slate-400 font-medium line-clamp-2 leading-relaxed">{hero.description}</p>
                  
                  <div className="pt-2 text-[11px] text-slate-600 space-y-0.5 border-t border-slate-50 mt-2">
                    <p><span className="font-semibold text-slate-800">Action:</span> {hero.ctaText}</p>
                    <p className="truncate"><span className="font-semibold text-slate-800">Redirect Link:</span> {hero.ctaLink}</p>
                  </div>
                </div>

                {/* এডিট এবং ডিলিট কুইক বাটন */}
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button 
                    onClick={() => handleEditOpen(hero)} 
                    className="p-2 text-blue-600 hover:bg-blue-50 border border-blue-200 rounded-md cursor-pointer transition-colors"
                    title="Edit Banner"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button 
                    onClick={() => hero._id && handleDelete(hero._id)} 
                    className="p-2 text-red-600 hover:bg-red-50 border border-red-200 rounded-md cursor-pointer transition-colors"
                    title="Delete Banner"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}