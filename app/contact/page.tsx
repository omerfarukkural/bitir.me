"use client";

import { useState } from "react";
import { EnvelopeIcon, MapPinIcon, GlobeAltIcon, HeartIcon } from "@heroicons/react/24/solid";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 py-16 text-center text-white px-4">
        <h1 className="text-4xl sm:text-5xl font-black mb-3">İletişim</h1>
        <p className="text-lg opacity-90">Bize ulaşın, birlikte güzel işler yapalım.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-6">Bize Ulaşın</h2>
            <div className="space-y-5">
              {[
                {
                  icon: <EnvelopeIcon className="w-5 h-5 text-amber-500" />,
                  label: "E-posta",
                  value: "admin@bitebimuv.org",
                },
                {
                  icon: <GlobeAltIcon className="w-5 h-5 text-amber-500" />,
                  label: "Web Sitesi",
                  value: "bitebimuv.com",
                },
                {
                  icon: <MapPinIcon className="w-5 h-5 text-amber-500" />,
                  label: "Faaliyet Bölgeleri",
                  value: "Hatay · Adana · Mersin · Ankara · İstanbul",
                },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{c.label}</p>
                    <p className="text-gray-800 font-medium mt-0.5">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <HeartIcon className="w-8 h-8 text-amber-500 mb-3" />
              <h3 className="font-bold text-gray-800 mb-2">Gönüllü Olmak İster Misiniz?</h3>
              <p className="text-sm text-gray-600">
                Ekibimize katılmak, proje önermek veya iş birliği yapmak için lütfen aşağıdaki
                formu doldurun. En kısa sürede size dönüş yapacağız.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div className="bg-white rounded-2xl shadow-sm p-10 text-center h-full flex flex-col items-center justify-center">
                <HeartIcon className="w-16 h-16 text-amber-500 mb-4" />
                <h3 className="text-2xl font-black text-gray-900 mb-2">Mesajınız İletildi!</h3>
                <p className="text-gray-600">En kısa sürede size geri döneceğiz.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-5">
                <h2 className="text-xl font-bold text-gray-800">Mesaj Gönder</h2>
                {[
                  { name: "name", label: "Ad Soyad", type: "text", placeholder: "Ali Veli" },
                  { name: "email", label: "E-posta", type: "email", placeholder: "ali@example.com" },
                  { name: "subject", label: "Konu", type: "text", placeholder: "Gönüllülük / İş Birliği / Destek..." },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      value={(form as Record<string, string>)[f.name]}
                      onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mesajınız</label>
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-3 rounded-xl shadow-md transition-all hover:shadow-lg"
                >
                  Gönder →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
