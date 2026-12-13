const express = require('express');
const Course = require('../models/course.model');

const router = express.Router();
let memoryCourses = [];
let nextMemoryId = 1;

const useMongo = () => Boolean(global.mongoReady);
const normalize = (course) => ({
  id: course._id?.toString() || course.id,
  title: course.title,
  description: course.description,
  instructor: course.instructor,
  price: course.price,
  category: course.category,
  enrolledStudents: course.enrolledStudents,
  createdAt: course.createdAt,
  updatedAt: course.updatedAt
});

router.get('/', async (req, res, next) => {
  try {
    const courses = useMongo() ? await Course.find().sort({ createdAt: -1 }) : memoryCourses;
    res.json({ count: courses.length, data: courses.map(normalize) });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const course = useMongo()
      ? await Course.findById(req.params.id)
      : memoryCourses.find((item) => item.id === req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json({ data: normalize(course) });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.title || !payload.description || !payload.instructor || payload.price === undefined || !payload.category) {
      return res.status(400).json({ error: 'title, description, instructor, price, and category are required' });
    }
    const course = useMongo()
      ? await Course.create(payload)
      : { ...payload, id: String(nextMemoryId++), enrolledStudents: payload.enrolledStudents ?? 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    if (!useMongo()) memoryCourses.unshift(course);
    res.status(201).json({ message: 'Course created', data: normalize(course) });
  } catch (error) { next(error); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const course = useMongo()
      ? await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      : memoryCourses.find((item) => item.id === req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    if (!useMongo()) Object.assign(course, req.body, { updatedAt: new Date().toISOString() });
    res.json({ message: 'Course updated', data: normalize(course) });
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = useMongo()
      ? await Course.findByIdAndDelete(req.params.id)
      : memoryCourses.find((item) => item.id === req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Course not found' });
    if (!useMongo()) memoryCourses = memoryCourses.filter((item) => item.id !== req.params.id);
    res.json({ message: 'Course deleted', data: normalize(deleted) });
  } catch (error) { next(error); }
});

module.exports = router;
