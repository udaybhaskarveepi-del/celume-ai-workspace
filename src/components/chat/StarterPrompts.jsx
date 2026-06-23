import { QA_BANK } from '../../data/predefinedResponses'

export function StarterPrompts({ category, onPick }) {
  const suggestions = (QA_BANK[category] ?? QA_BANK.general).map((entry) => entry.q)

  return (
    <div className="mx-auto max-w-md px-6 text-center">
      <h2 className="text-base font-semibold text-slate-700 dark:text-slate-200">
        Start the conversation
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Try one of these prompts, or write your own below.
      </p>
      <div className="mt-4 flex flex-col gap-2">
        {suggestions.map((q) => (
          <button
            key={q}
            onClick={() => onPick(q)}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-left text-sm text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
