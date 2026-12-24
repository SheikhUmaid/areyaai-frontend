import { FiImage, FiSend, FiUploadCloud, FiVideo, FiX } from 'react-icons/fi'
import { COVER_TYPES, MAX_COVER_MB, usePublishPrompt } from '../hooks/usePublishPrompt'
import { AI_TOOLS, CATEGORIES } from '../data/promptOptions'

const input = 'mt-2 block w-full min-w-0 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 font-normal text-stone-900 placeholder:text-stone-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-blue-100'
const choice = 'flex min-h-11 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-2 text-sm font-medium text-stone-700 hover:border-blue-300 aria-pressed:border-blue-500 aria-pressed:bg-blue-50 aria-pressed:text-blue-700'

export default function PublishPrompt() {
  const {
    formData, setFormData, imagePreview, isVideo, publishProgress, submitting, loadingData,
    isEditMode, fileInputRef, handleChange, handleToolSelect, handleImageChange, handleDrop,
    handleRemoveImage, handleSubmit, handleCancel,
  } = usePublishPrompt()

  if (loadingData) return <p role="status" className="p-10 text-center">Loading prompt…</p>

  return (
    <div className="mx-auto max-w-3xl px-3 py-5 sm:px-6 sm:py-9">
      <header className="mb-5 px-1 sm:mb-7">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{isEditMode ? 'Edit prompt' : 'Publish a prompt'}</h1>
        <p className="mt-1.5 text-sm text-stone-600 sm:text-base">
          {isEditMode ? 'Update the details of your prompt.' : 'Share the prompt and an example of what it creates.'}
        </p>
      </header>

      <form onSubmit={handleSubmit} aria-busy={submitting}
        className="space-y-6 rounded-2xl border border-stone-200 bg-white p-4 text-sm font-medium shadow-xs sm:rounded-3xl sm:p-8">
        <label className="block">
          Title
          <input className={input} name="promptTitle" value={formData.promptTitle} onChange={handleChange}
            placeholder="Golden hour portrait" required />
        </label>
        <label className="block">
          Short description
          <textarea className={input + ' resize-y'} name="promptDescription" value={formData.promptDescription}
            rows={2} onChange={handleChange} placeholder="What does your prompt create?" required />
        </label>

        <section aria-labelledby="cover-title">
          <h2 id="cover-title" className="mb-2">Cover image or video</h2>
          {imagePreview ? (
            <div className="relative overflow-hidden rounded-xl bg-stone-100">
              {isVideo ? (
                <video src={imagePreview} className="max-h-72 w-full object-contain" controls playsInline muted />
              ) : (
                <img src={imagePreview} alt="Cover preview" className="max-h-72 w-full object-contain" />
              )}
              {!isEditMode && (
                <button type="button" aria-label="Remove cover" onClick={handleRemoveImage}
                  className="absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-white shadow-sm">
                  <FiX size={19} />
                </button>
              )}
            </div>
          ) : !isEditMode && (
            <button type="button" onClick={() => fileInputRef.current?.click()} onDrop={handleDrop}
              onDragOver={event => event.preventDefault()}
              className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-blue-300 bg-blue-50/60 px-3 py-6 text-center text-blue-700 hover:bg-blue-50 sm:py-9">
              <FiUploadCloud size={26} />
              <span>Choose a file<span className="hidden sm:inline"> or drag it here</span></span>
              <span className="text-xs leading-5 font-normal text-stone-600">JPG, PNG, WebP, GIF, MP4, WebM or OGG · Up to {MAX_COVER_MB} MB</span>
            </button>
          )}
          {isEditMode ? (
            <p className="mt-2 text-sm font-normal text-stone-500">The cover stays the same when editing.</p>
          ) : (
            <input ref={fileInputRef} type="file" accept={COVER_TYPES.join(',')} hidden onChange={handleImageChange} />
          )}
        </section>

        <label className="block">
          Prompt
          <textarea className={input + ' resize-y leading-relaxed'} name="promptContent" value={formData.promptContent}
            rows={5} onChange={handleChange} placeholder="Write or paste your full prompt here…" required />
        </label>
        <fieldset>
          <legend className="mb-2">Prompt type</legend>
          <div className="grid grid-cols-2 gap-2">
            {[['image', FiImage, 'Image'], ['video', FiVideo, 'Video']].map(([type, Icon, label]) => (
              <button type="button" className={choice + ' disabled:cursor-not-allowed disabled:opacity-50'} key={type}
                disabled={!isEditMode && isVideo && type === 'image'}
                aria-pressed={formData.type === type} onClick={() => setFormData({ ...formData, type })}>
                <Icon aria-hidden size={17} /> {label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2">AI tool</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {AI_TOOLS.map(tool => (
              <button type="button" key={tool} aria-pressed={formData.aiTool === tool} className={choice}
                onClick={() => handleToolSelect(tool)}>{tool}</button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          Category
          <select className={input} name="category" value={formData.category} onChange={handleChange} required>
            <option value="" disabled>Choose a category</option>
            {CATEGORIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <div className="flex flex-col gap-2 border-t border-stone-100 pt-5 sm:flex-row sm:justify-end">
          <button type="submit" disabled={submitting}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-white hover:bg-blue-700 disabled:opacity-60 sm:order-last">
            <FiSend size={16} /> {isEditMode ? 'Save changes' : 'Publish prompt'}
          </button>
          <button type="button" disabled={submitting} onClick={handleCancel}
            className="min-h-12 rounded-xl px-6 text-stone-600 hover:bg-stone-100">Cancel</button>
        </div>
      </form>
      {submitting && (
        <div role="status" className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-2xl bg-white p-7 text-center font-medium shadow-xl">
            {isEditMode ? 'Saving changes…' : publishProgress === 100 ? 'Publishing prompt…' : `Uploading cover… ${publishProgress}%`}
            <progress aria-label="Publishing" max={100} value={isEditMode || publishProgress === 100 ? undefined : publishProgress}
              className="mt-3 block h-2 w-full accent-blue-600" />
          </div>
        </div>
      )}
    </div>
  )
}
