import React, { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { getOpeningBySlug, slugify } from '../data/openings';
import { apiUrl } from '../lib/api';
import {
  ArrowLeft, Send, Sparkles, Briefcase, UploadCloud, CheckCircle, X, FileText
} from 'lucide-react';
import { toast } from 'sonner';

const JobApplicationPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const job = getOpeningBySlug(slug);

  const [formData, setFormData] = useState({
    name: '',
    college: '',
    email: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  // 404 fallback
  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex flex-col items-center justify-center text-center px-6">
        <Navbar />
        <h1 className="text-4xl font-light text-white mb-4 mt-32">Opening Not Found</h1>
        <p className="text-gray-400 font-light mb-8">This job posting doesn't exist or may have been removed.</p>
        <Link to="/career-options">
          <Button className="bg-gradient-to-r from-teal-500 to-teal-700 text-white px-8 py-5 rounded-xl">
            View All Openings
          </Button>
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFile = (file) => {
    if (!file) return;
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      toast.error('Please upload a PDF or Word document (.pdf, .doc, .docx)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be under 5 MB');
      return;
    }
    setResumeFile(file);
  };

  const handleFileInput = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const removeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.college || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!resumeFile) {
      toast.error('Please upload your resume or CV');
      return;
    }

    setIsSubmitting(true);
    try {
      // Convert resume file to Base64 so Apps Script can save it to Google Drive
      const toBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload  = () => resolve(reader.result.split(',')[1]); // strip data:...;base64,
          reader.onerror = reject;
        });

      const resumeBase64 = await toBase64(resumeFile);

      const payload = {
        role:         job.title,
        name:         formData.name,
        college:      formData.college,
        email:        formData.email,
        resumeBase64: resumeBase64,
        resumeName:   resumeFile.name,
        resumeMime:   resumeFile.type,
      };

      const res = await fetch(apiUrl('/api/applications'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      toast.success("Application submitted! We'll be in touch soon 🎉");
      setFormData({ name: '', college: '', email: '' });
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950" />
        <div className="absolute top-1/3 -left-48 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-2 pb-6">
          {/* Back link — left-anchored, away from heading */}
          <Link
            to="/career-options"
            className="inline-flex items-center space-x-2 text-teal-400 hover:text-teal-300 font-light text-sm transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Back to Career Options</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/30 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-light text-teal-300">Now Accepting Applications</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              {job.title}
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mb-8" />

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="inline-flex items-center space-x-2 px-4 py-2 bg-teal-500/15 border border-teal-500/30 rounded-full text-sm text-teal-300 font-light">
              <Briefcase className="w-4 h-4" />
              <span>{job.type}</span>
            </span>
            <span className="px-4 py-2 bg-slate-700/70 border border-slate-600/60 rounded-full text-sm text-gray-200 font-light">
              {job.domain}
            </span>
          </div>

          {/* Description card */}
          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-10 hover:border-teal-500/40 transition-all duration-500">
            <h2 className="text-xl font-light text-teal-300 mb-4">About This Role</h2>
            <div className="space-y-4">
              {job.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-200 font-light leading-relaxed text-lg">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ── Application Form ── */}
      <section className="relative pt-16 lg:pt-20 pb-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              Apply for this <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">Position</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto" />
          </div>

          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/25 rounded-2xl p-8 lg:p-12 hover:border-teal-500/40 transition-all duration-500">
            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Position (auto-filled, read-only) */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-2">
                  Applying For
                </label>
                <div className="flex items-center bg-slate-900/80 border border-teal-500/30 rounded-lg h-12 px-4">
                  <Briefcase className="w-4 h-4 text-teal-400 mr-3 flex-shrink-0" />
                  <span className="text-teal-300 font-light">{job.title}</span>
                  <span className="ml-auto text-xs text-gray-500 italic">Auto-filled</span>
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-light text-gray-300 mb-2">
                  Full Name <span className="text-teal-400">*</span>
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="bg-slate-900/60 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg h-12"
                  required
                />
              </div>

              {/* College */}
              <div>
                <label htmlFor="college" className="block text-sm font-light text-gray-300 mb-2">
                  College / University <span className="text-teal-400">*</span>
                </label>
                <Input
                  id="college"
                  name="college"
                  type="text"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Your college or university name"
                  className="bg-slate-900/60 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg h-12"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-light text-gray-300 mb-2">
                  Email Address <span className="text-teal-400">*</span>
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="bg-slate-900/60 border-teal-500/20 focus:border-teal-400 text-white placeholder:text-gray-500 rounded-lg h-12"
                  required
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-2">
                  Resume / CV <span className="text-teal-400">*</span>
                  <span className="ml-2 text-gray-500 text-xs">(PDF, DOC, DOCX — max 5 MB)</span>
                </label>

                {resumeFile ? (
                  /* File preview */
                  <div className="flex items-center justify-between bg-teal-500/10 border border-teal-500/40 rounded-xl px-5 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-teal-400" />
                      </div>
                      <div>
                        <p className="text-white font-light text-sm truncate max-w-xs">{resumeFile.name}</p>
                        <p className="text-gray-400 text-xs">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="text-gray-400 hover:text-red-400 transition-colors duration-200 p-1 rounded-lg hover:bg-red-500/10"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  /* Drop zone */
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl px-6 py-10 cursor-pointer transition-all duration-300 ${
                      isDragging
                        ? 'border-teal-400 bg-teal-500/10 scale-[1.01]'
                        : 'border-teal-500/25 bg-slate-900/40 hover:border-teal-400/60 hover:bg-teal-500/5'
                    }`}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-teal-600/20 rounded-xl flex items-center justify-center">
                      <UploadCloud className="w-7 h-7 text-teal-400" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-light">
                        Drop your file here, or{' '}
                        <span className="text-teal-400 hover:text-teal-300 transition-colors">browse</span>
                      </p>
                      <p className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX supported</p>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal py-6 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-teal-500/40 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-base"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                {!isSubmitting && (
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                )}
                {isSubmitting && (
                  <span className="ml-2 w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                )}
              </Button>

            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JobApplicationPage;
