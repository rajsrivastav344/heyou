const mongoose = require('mongoose');
const slugify  = require('slugify');

const ProjectSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  slug:        { type: String, unique: true },
  subtitle:    { type: String },
  description: { type: String, required: true },
  tags:        [{ type: String }],
  coverImage:  { type: String },
  accentColor: { type: String, default: '#1a1a1a' },
  stats:       [{ label: String, value: String }],
  featured:    { type: Boolean, default: false },
  order:       { type: Number, default: 0 },
  liveUrl:     { type: String },
  isPublished: { type: Boolean, default: true },
}, { timestamps: true });

ProjectSchema.pre('save', function (next) {
  if (this.isModified('title')) this.slug = slugify(this.title, { lower: true, strict: true });
  next();
});

module.exports = mongoose.model('Project', ProjectSchema);
