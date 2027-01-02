import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, Phone, Mail, MapPin, CheckCircle2, ShieldCheck, Clock, ExternalLink, SlidersHorizontal, X } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function QuoteFormSection({
  preselectedService,
  preselectedSpout,
  customSpoutSpec,
  onEditCustomSpec,
  onClearCustomSpec
}) {
  const { addQuote, spoutTypes } = useStore();
  const formConfig = siteData.quoteForm;
  const [submittedQuoteId, setSubmittedQuoteId] = useState('');

  // Merge default preferences with any custom products added via Admin Panel
  const spoutPreferenceOptions = [
    ...formConfig.spoutPreferences,
    ...spoutTypes
      .map((p) => p.name)
      .filter((name) => name && !formConfig.spoutPreferences.some((opt) => opt.toLowerCase().includes(name.toLowerCase())))
  ];

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    location: '',
    serviceRequired: formConfig.services[0],
    spoutPreference: formConfig.spoutPreferences[0],
    supplyFormat: formConfig.supplyFormats[0],
    approximateQuantity: formConfig.quantityRanges[1],
    requestSamples: true,
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedSpout) {
      setFormData((prev) => ({ ...prev, spoutPreference: preselectedSpout }));
    }
  }, [preselectedSpout]);

  // Auto-load customized spout configuration directly into quote form
  useEffect(() => {
    if (!customSpoutSpec) return;

    const matchedSpoutPref =
      customSpoutSpec.capType === 'Flip Cap'
        ? formConfig.spoutPreferences[1]
        : customSpoutSpec.capType === 'Flower Cap' || customSpoutSpec.capColorId !== 'white' || customSpoutSpec.nozzleColorId !== 'white'
        ? formConfig.spoutPreferences[2]
        : formConfig.spoutPreferences[0];

    const matchedSupply =
      customSpoutSpec.supplyFormatId === 'unassembled'
        ? formConfig.supplyFormats[1]
        : formConfig.supplyFormats[0];

    const unitLine = customSpoutSpec.unitOption ? ` (${customSpoutSpec.unitOption})` : '';
    const autoNotes = `Custom Spout Spec: ${customSpoutSpec.sizeLabel} • ${customSpoutSpec.channel} • ${customSpoutSpec.capType}${unitLine} • ${customSpoutSpec.supplyFormatLabel} • Cap Color: ${customSpoutSpec.capColorName} • Nozzle Color: ${customSpoutSpec.nozzleColorName}`;

    setFormData((prev) => ({
      ...prev,
      serviceRequired: 'Direct Spout Supply (Bulk Trading)',
      spoutPreference: matchedSpoutPref,
      supplyFormat: matchedSupply,
      message: autoNotes
    }));
  }, [customSpoutSpec, formConfig.spoutPreferences, formConfig.supplyFormats]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Contact name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone / WhatsApp number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }
    if (!formData.location.trim()) newErrors.location = 'City & State is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppLink = () => {
    const message = `*New B2B Inquiry for BSA Packaging*
----------------------------------------
*Name:* ${formData.fullName}
*Company:* ${formData.companyName}
*Phone/WhatsApp:* ${formData.phone}
*Email:* ${formData.email || 'Not provided'}
*Location:* ${formData.location}

*Service Required:* ${formData.serviceRequired}
*Spout Type:* ${formData.spoutPreference}
*Supply Format:* ${formData.supplyFormat}
*Volume:* ${formData.approximateQuantity}
*Request Samples:* ${formData.requestSamples ? 'YES (Send Sample Kit)' : 'No'}

*Additional Notes:*
${formData.message || 'No additional notes'}`;

    return `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Save quotation directly to Cloud Firestore (visible instantly in #admin)
    const savedQuote = await addQuote({
      ...formData,
      customSpoutSpec: customSpoutSpec || null
    });
    if (savedQuote?.id) {
      setSubmittedQuoteId(savedQuote.id);
    }

    if (siteData.company.web3FormsKey && !siteData.company.web3FormsKey.includes('YOUR_')) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: siteData.company.web3FormsKey,
            subject: `New B2B Lead: ${formData.companyName} (${formData.serviceRequired})`,
            ...formData
          })
        });

        if (response.ok) {
          setIsSubmitted(true);
          setIsSubmitting(false);
          return;
        }
      } catch (err) {
        console.warn('Web3Forms fetch error, using fallback:', err);
      }
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded-xl text-base sm:text-sm bg-[#030B17]/80 border text-[#F7FAFF] placeholder-[#526A82] focus:outline-none focus:ring-2 focus:ring-[#00C8F5]/35 focus:border-[#00C8F5] transition-all';

  return (
    <section id="quote" className="relative py-16 md:py-24 section-midnight border-b border-[rgba(93,180,218,0.15)] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full blur-[150px] opacity-25"
        style={{ background: 'rgba(0, 200, 245, 0.16)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="section-pill mb-3">
            {formConfig.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {formConfig.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
            {formConfig.subtitle}
          </p>
        </motion.div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Factory Contact Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="glass-card-static relative overflow-hidden p-6 sm:p-8 rounded-2xl border-[rgba(0,200,245,0.28)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C8F5] via-[#08D9FF]/60 to-transparent" />
              <div className="text-xs uppercase tracking-[0.14em] font-bold text-[#00C8F5] mb-2">
                Direct Factory Desk
              </div>

              <h3 className="font-display text-xl font-bold text-[#F7FAFF]">
                BSA Packaging
              </h3>
              <p className="mt-1 text-xs text-[#71869C]">
                GST Registered Flexible Packaging &amp; Spout Fixing Unit
              </p>

              <div className="mt-6 space-y-5 text-sm">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.32)] flex items-center justify-center shrink-0 text-[#00C8F5]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#526A82] block">Phone / WhatsApp</span>
                    <a
                      href={`tel:${siteData.company.contact.phoneRaw}`}
                      className="font-semibold text-base text-[#F7FAFF] hover:text-[#08D9FF] transition-colors"
                    >
                      {siteData.company.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.32)] flex items-center justify-center shrink-0 text-[#00C8F5]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#526A82] block">Commercial &amp; RFQ Email</span>
                    <a
                      href={`mailto:${siteData.company.contact.salesEmail}`}
                      className="font-medium text-sm text-[#58DDF5] hover:text-[#08D9FF] hover:underline break-all"
                    >
                      {siteData.company.contact.salesEmail}
                    </a>
                  </div>
                </div>

                {/* Factory Address & Google Maps Link */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.32)] flex items-center justify-center shrink-0 text-[#00C8F5]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#526A82] block">Factory Address</span>
                    <p className="text-xs sm:text-sm text-[#A8B8CA] leading-relaxed mt-0.5">
                      {siteData.company.address.full}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <a
                        href="#facility-map"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#08D9FF] hover:underline"
                      >
                        <span>View Street Map</span>
                      </a>
                      <span className="text-[#526A82]">•</span>
                      <a
                        href={siteData.company.address.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#08D9FF] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.32)] flex items-center justify-center shrink-0 text-[#00C8F5]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#526A82] block">Operating Hours</span>
                    <p className="font-medium text-[#F7FAFF] text-xs sm:text-sm mt-0.5">
                      {siteData.company.contact.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[rgba(93,180,218,0.15)]">
                <a
                  href={`https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(siteData.company.contact.whatsappDefaultText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm border-[rgba(0,200,245,0.4)]"
                >
                  <MessageSquare className="w-4 h-4 text-[#00C8F5]" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service Commitments */}
            <div className="glass-card-static p-5 rounded-2xl text-xs space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#F7FAFF]">
                <ShieldCheck className="w-4 h-4 text-[#00C8F5] shrink-0" />
                <span>B2B Service Commitments</span>
              </div>
              <ul className="space-y-1 text-[#A8B8CA] pl-6 list-disc">
                <li>Formal quotations shared within 2–4 business hours.</li>
                <li>Physical sample kits dispatched across India within 24 hours.</li>
                <li>Complimentary trial welding on customer-supplied laminate pouches.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Elevated Glassmorphism B2B Quote Form */}
          <div className="lg:col-span-7">
            <div className="glass-card-static relative overflow-hidden p-6 sm:p-8 rounded-2xl border-[rgba(0,200,245,0.3)] shadow-[0_0_40px_rgba(0,200,245,0.12)]">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C8F5] via-[#58DDF5] to-[#075B86]" />

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="border-b border-[rgba(93,180,218,0.18)] pb-4 mb-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7FAFF]">
                      Request Bulk Quotation or Sample Kit
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8B8CA] mt-1">
                      Provide your pouch specifications below. Fields marked with * are required.
                    </p>
                  </div>

                  {/* Auto-Loaded Custom Spout Specification Card */}
                  {customSpoutSpec && (
                    <div className="p-3.5 rounded-xl bg-[rgba(0,200,245,0.1)] border border-[rgba(0,200,245,0.4)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#030B17] border border-[rgba(0,200,245,0.3)] shrink-0">
                          <img
                            src={customSpoutSpec.previewImage}
                            alt="Customized spout preview"
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <div className="text-xs">
                          <span className="font-bold text-[#08D9FF] flex items-center gap-1">
                            <SlidersHorizontal className="w-3.5 h-3.5" />
                            Custom Spout Loaded
                          </span>
                          <p className="font-semibold text-[#F7FAFF] mt-0.5">
                            {customSpoutSpec.sizeLabel} • {customSpoutSpec.capType} • {customSpoutSpec.supplyFormatLabel}
                          </p>
                          <p className="text-[11px] text-[#A8B8CA] mt-0.5">
                            {customSpoutSpec.channel}
                            {customSpoutSpec.unitOption ? ` • ${customSpoutSpec.unitOption}` : ''} • Cap: {customSpoutSpec.capColorName}, Nozzle: {customSpoutSpec.nozzleColorName}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditCustomSpec && onEditCustomSpec()}
                          className="btn-glass px-3 py-1.5 rounded-lg text-[11px]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onClearCustomSpec && onClearCustomSpec()}
                          className="p-1.5 rounded-lg text-[#71869C] hover:text-[#F7FAFF] hover:bg-[#0D2035]"
                          aria-label="Remove custom spout"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g., Rajesh Sharma"
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-[#08D9FF] ring-2 ring-[#08D9FF]/30' : 'border-[rgba(93,180,218,0.22)]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[#58DDF5] text-xs mt-1 font-medium">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Company / Brand Name *
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g., Himalaya Foods Pvt Ltd"
                        className={`${inputBaseClass} ${
                          errors.companyName ? 'border-[#08D9FF] ring-2 ring-[#08D9FF]/30' : 'border-[rgba(93,180,218,0.22)]'
                        }`}
                      />
                      {errors.companyName && (
                        <p className="text-[#58DDF5] text-xs mt-1 font-medium">{errors.companyName}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g., +91 98682 26908"
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-[#08D9FF] ring-2 ring-[#08D9FF]/30' : 'border-[rgba(93,180,218,0.22)]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-[#58DDF5] text-xs mt-1 font-medium">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Business Email (Optional)
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="procurement@company.com"
                        className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                      />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div>
                    <label htmlFor="location" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                      Plant City &amp; State *
                    </label>
                    <input
                      id="location"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g., Ahmedabad (Gujarat) or Greater Noida (UP)"
                      className={`${inputBaseClass} ${
                        errors.location ? 'border-[#08D9FF] ring-2 ring-[#08D9FF]/30' : 'border-[rgba(93,180,218,0.22)]'
                      }`}
                    />
                    {errors.location && (
                      <p className="text-[#58DDF5] text-xs mt-1 font-medium">{errors.location}</p>
                    )}
                  </div>

                  {/* Row 4 */}
                  <div>
                    <label htmlFor="serviceRequired" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={handleChange}
                      className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                    >
                      {formConfig.services.map((svc, i) => (
                        <option key={i} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 5 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="spoutPreference" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Spout Preference
                      </label>
                      <select
                        id="spoutPreference"
                        name="spoutPreference"
                        value={formData.spoutPreference}
                        onChange={handleChange}
                        className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                      >
                        {spoutPreferenceOptions.map((sp, i) => (
                          <option key={i} value={sp}>
                            {sp}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="supplyFormat" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                        Supply Configuration
                      </label>
                      <select
                        id="supplyFormat"
                        name="supplyFormat"
                        value={formData.supplyFormat}
                        onChange={handleChange}
                        className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                      >
                        {formConfig.supplyFormats.map((sf, i) => (
                          <option key={i} value={sf}>
                            {sf}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 6 */}
                  <div>
                    <label htmlFor="approximateQuantity" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                      Estimated Batch / Monthly Volume
                    </label>
                    <select
                      id="approximateQuantity"
                      name="approximateQuantity"
                      value={formData.approximateQuantity}
                      onChange={handleChange}
                      className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                    >
                      {formConfig.quantityRanges.map((q, i) => (
                        <option key={i} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Checkbox */}
                  <div className="p-3.5 rounded-xl bg-[#030B17]/65 border border-[rgba(93,180,218,0.18)] flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="requestSamples"
                      name="requestSamples"
                      checked={formData.requestSamples}
                      onChange={handleChange}
                      className="w-4 h-4 mt-0.5 rounded accent-[#00C8F5] border-[rgba(93,180,218,0.3)]"
                    />
                    <label htmlFor="requestSamples" className="text-xs sm:text-sm text-[#A8B8CA] cursor-pointer">
                      <span className="font-semibold text-[#F7FAFF]">Request physical sample kit</span> (includes sealed pouch samples, screw-cap spouts, and flip-top spouts).
                    </label>
                  </div>

                  {/* Notes */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#A8B8CA] mb-1.5">
                      Product Details / Additional Notes (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="e.g., 200ml mango pulp stand-up pouches, 15mm spout fixing required in Gujarat."
                      className={`${inputBaseClass} border-[rgba(93,180,218,0.22)]`}
                    ></textarea>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-cyan flex-1 py-3.5 px-5 rounded-full text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Quote Request'}</span>
                    </button>

                    <a
                      href={generateWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass py-3.5 px-5 rounded-full text-sm flex items-center justify-center gap-2 border-[rgba(0,200,245,0.4)]"
                    >
                      <MessageSquare className="w-4 h-4 text-[#00C8F5]" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-xs text-[#71869C] text-center">
                    Direct B2B inquiry. Responses sent via official phone, WhatsApp, or email.
                  </p>
                </form>
              ) : (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[rgba(0,200,245,0.14)] border border-[rgba(0,200,245,0.45)] flex items-center justify-center text-[#08D9FF] shadow-[0_0_28px_rgba(0,200,245,0.25)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F7FAFF]">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 text-sm text-[#A8B8CA] max-w-md mx-auto">
                      Thank you, <strong className="text-[#F7FAFF]">{formData.fullName}</strong>. Your inquiry for{' '}
                      <span className="font-semibold text-[#08D9FF]">{formData.companyName}</span> has been prepared.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#030B17]/80 border border-[rgba(93,180,218,0.2)] text-xs text-left max-w-md mx-auto space-y-1.5 text-[#A8B8CA]">
                    {submittedQuoteId && (
                      <div><span className="text-[#71869C]">Reference ID:</span> <strong className="text-[#08D9FF]">{submittedQuoteId}</strong></div>
                    )}
                    <div><span className="text-[#71869C]">Service:</span> {formData.serviceRequired}</div>
                    <div><span className="text-[#71869C]">Spout:</span> {formData.spoutPreference}</div>
                    <div><span className="text-[#71869C]">Format:</span> {formData.supplyFormat}</div>
                    {customSpoutSpec && (
                      <div>
                        <span className="text-[#71869C]">Custom Spec:</span>{' '}
                        {customSpoutSpec.sizeLabel} • {customSpoutSpec.capType}
                        {customSpoutSpec.unitOption ? ` (${customSpoutSpec.unitOption})` : ''} • Cap: {customSpoutSpec.capColorName}, Nozzle: {customSpoutSpec.nozzleColorName}
                      </div>
                    )}
                    <div><span className="text-[#71869C]">Volume:</span> {formData.approximateQuantity}</div>
                    <div><span className="text-[#71869C]">Location:</span> {formData.location}</div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={generateWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyan w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Summary on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="btn-glass w-full sm:w-auto py-3 px-5 rounded-full text-xs"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
