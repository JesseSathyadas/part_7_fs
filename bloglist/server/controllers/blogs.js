import express from 'express'
import Blog from '../models/blog.js'
import middleware from '../utils/middleware.js'

const router = express.Router()
router.get('/', async (_req, res, next) => {
  try { res.json(await Blog.find({}).populate('user', { username: 1, name: 1 })) }
  catch (error) { next(error) }
})
router.post('/', middleware.userExtractor, async (req, res, next) => {
  try {
    const { title, author, url, likes = 0 } = req.body
    if (!title || !url) return res.status(400).json({ error: 'title and url are required' })
    const blog = await new Blog({ title, author, url, likes, user: req.user._id }).save()
    res.status(201).json(await blog.populate('user', { username: 1, name: 1 }))
  } catch (error) { next(error) }
})
router.delete('/:id', middleware.userExtractor, async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ error: 'blog not found' })
    if (blog.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'only the creator can delete this blog' })
    }
    await blog.deleteOne()
    res.status(204).end()
  } catch (error) { next(error) }
})
router.put('/:id', middleware.userExtractor, async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, { likes: req.body.likes }, { new: true, runValidators: true })
      .populate('user', { username: 1, name: 1 })
    if (!blog) return res.status(404).json({ error: 'blog not found' })
    res.json(blog)
  } catch (error) { next(error) }
})
router.post('/:id/comments', async (req, res, next) => {
  try {
    const comment = String(req.body.comment || '').trim()
    if (!comment) return res.status(400).json({ error: 'comment is required' })
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: comment } },
      { new: true, runValidators: true },
    ).populate('user', { username: 1, name: 1 })
    if (!blog) return res.status(404).json({ error: 'blog not found' })
    res.status(201).json(blog)
  } catch (error) { next(error) }
})
export default router
