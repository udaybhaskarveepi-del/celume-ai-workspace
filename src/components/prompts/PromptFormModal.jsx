import { useState } from 'react'
import { Modal } from '../common/Modal'
import { Button } from '../common/Button'
import { Input, Textarea } from '../common/Input'
import { CATEGORIES } from '../../data/categories'

const EMPTY = { title: '', category: CATEGORIES[0].id, content: '' }

export function PromptFormModal({ open, onClose, onSubmit, initialValue }) {
  const [form, setForm] = useState(initialValue ?? EMPTY)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) return
    onSubmit(form)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={initialValue ? 'Edit prompt' : 'New prompt template'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input
          label="Title"
          value={form.title}
          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          placeholder="e.g. Cold outreach email"
          required
        />
        <label className="flex flex-col gap-1.5 text-left">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Category</span>
          <select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
        <Textarea
          label="Prompt content"
          rows={4}
          value={form.content}
          onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
          placeholder="Write the prompt text..."
          required
        />
        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{initialValue ? 'Save changes' : 'Create prompt'}</Button>
        </div>
      </form>
    </Modal>
  )
}
