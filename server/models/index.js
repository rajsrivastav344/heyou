const mongoose = require('mongoose');
const slugify  = require('slugify');

// ── Service ───────────────────────────────────────────────
const ServiceSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  slug:        { type: String, unique: true },
  shortDesc:   { type: String },
  longDesc:    { type: String },
  icon:        { type: String },
  order:       { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

ServiceSchema.pre('save', function (next) {
  if (this.isModified('title')) this.slug = slugify(this.title, { lower: true });
  next();
});

// ── Testimonial ───────────────────────────────────────────
const TestimonialSchema = new mongoose.Schema({
  author:      { type: String, required: true },
  role:        { type: String, required: true },
  company:     { type: String, required: true },
  companyLogo: { type: String },
  avatar:      { type: String },
  quote:       { type: String, required: true },
  stats:       [{ label: String, value: String }],
  featured:    { type: Boolean, default: false },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

// ── Journal / Blog post ───────────────────────────────────
const JournalSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  slug:        { type: String, unique: true },
  excerpt:     { type: String },
  content:     { type: String },
  categories:  [{ type: String }],
  coverImage:  { type: String },
  author:      { name: String, avatar: String },
  readTime:    { type: Number, default: 5 },
  isPublished: { type: Boolean, default: false },
  publishedAt: { type: Date },
}, { timestamps: true });

JournalSchema.pre('save', function (next) {
  if (this.isModified('title')) this.slug = slugify(this.title, { lower: true, strict: true });
  if (this.isPublished && !this.publishedAt) this.publishedAt = new Date();
  next();
});

// ── Client logo ───────────────────────────────────────────
const ClientSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  logo:    { type: String },
  website: { type: String },
  order:   { type: Number, default: 0 },
  active:  { type: Boolean, default: true },
}, { timestamps: true });

// ── Contact enquiry ───────────────────────────────────────
const ContactSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  company: { type: String },
  budget:  { type: String },
  message: { type: String, required: true },
  status:  { type: String, enum: ['new','read','replied'], default: 'new' },
  ip:      { type: String },
}, { timestamps: true });

module.exports = {
  Service:     mongoose.model('Service',     ServiceSchema),
  Testimonial: mongoose.model('Testimonial', TestimonialSchema),
  Journal:     mongoose.model('Journal',     JournalSchema),
  Client:      mongoose.model('Client',      ClientSchema),
  Contact:     mongoose.model('Contact',     ContactSchema),
};
