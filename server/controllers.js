const Project     = require('./models/Project');
const { Service, Testimonial, Journal, Client, Contact } = require('./models/index');

// ── Projects ─────────────────────────────────────────────
exports.getProjects = async (req, res) => {
  try {
    const { featured, limit = 20 } = req.query;
    const query = { isPublished: true };
    if (featured === 'true') query.featured = true;
    const projects = await Project.find(query).sort({ order: 1, createdAt: -1 }).limit(+limit);
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, isPublished: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: project });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ── Services ─────────────────────────────────────────────
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, data: services });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createService = async (req, res) => {
  try {
    const s = await Service.create(req.body);
    res.status(201).json({ success: true, data: s });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

// ── Testimonials ──────────────────────────────────────────
exports.getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ order: 1 });
    res.json({ success: true, data: testimonials });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createTestimonial = async (req, res) => {
  try {
    const t = await Testimonial.create(req.body);
    res.status(201).json({ success: true, data: t });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

// ── Journal ───────────────────────────────────────────────
exports.getPosts = async (req, res) => {
  try {
    const { limit = 10, category } = req.query;
    const query = { isPublished: true };
    if (category) query.categories = category;
    const posts = await Journal.find(query).sort({ publishedAt: -1 }).limit(+limit);
    res.json({ success: true, data: posts });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getPost = async (req, res) => {
  try {
    const post = await Journal.findOne({ slug: req.params.slug, isPublished: true });
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: post });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createPost = async (req, res) => {
  try {
    const post = await Journal.create(req.body);
    res.status(201).json({ success: true, data: post });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

// ── Clients ───────────────────────────────────────────────
exports.getClients = async (req, res) => {
  try {
    const clients = await Client.find({ active: true }).sort({ order: 1 });
    res.json({ success: true, data: clients });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// ── Contact ───────────────────────────────────────────────
exports.submitContact = async (req, res) => {
  try {
    const { name, email, company, budget, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    const contact = await Contact.create({ name, email, company, budget, message, ip: req.ip });
    // Nodemailer email sending would go here
    res.status(201).json({ success: true, message: "Thanks! We'll be in touch soon.", data: { id: contact._id } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
