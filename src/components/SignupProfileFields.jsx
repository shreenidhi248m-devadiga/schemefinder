import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, GraduationCap, MapPin, Search } from 'lucide-react'
import { EDUCATION_LEVELS, STATES_AND_UTS } from '../data/options'

const fieldClass =
  'block w-full rounded-xl border bg-white py-2.5 pr-9 pl-10 text-sm text-navy-900 focus:outline-none focus:ring-2 dark:bg-navy-950 dark:text-slate-100'

function ProfileSelect({
  id,
  name,
  label,
  icon: Icon,
  value,
  onChange,
  options,
  placeholder,
  searchable = true,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const searchRef = useRef(null)
  const filteredOptions = searchable
    ? options.filter((option) =>
        option.label.toLowerCase().includes(searchTerm.trim().toLowerCase())
      )
    : options
  const selectedOption = options.find((option) => option.value === value)

  useEffect(() => {
    if (!isOpen) return undefined

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    if (searchable) searchRef.current?.focus()
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  const chooseOption = (option) => {
    onChange(name, option.value)
    setIsOpen(false)
    setSearchTerm('')
    triggerRef.current?.focus()
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setIsOpen(false)
      triggerRef.current?.focus()
    } else if (event.key === 'ArrowDown' && filteredOptions.length) {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, filteredOptions.length - 1))
    } else if (event.key === 'ArrowUp' && filteredOptions.length) {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter' && filteredOptions[activeIndex]) {
      event.preventDefault()
      chooseOption(filteredOptions[activeIndex])
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <label id={`${id}-label`} htmlFor={id} className="block text-xs font-semibold text-navy-900 dark:text-slate-100">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Icon
          className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`${id}-listbox`}
          aria-labelledby={`${id}-label`}
          onClick={() => {
            setSearchTerm('')
            setActiveIndex(0)
            setIsOpen((open) => !open)
          }}
          className={`${fieldClass} flex cursor-pointer items-center justify-between border-slate-300 text-left focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400 ${
            selectedOption ? '' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <span className="truncate">{selectedOption?.label || placeholder}</span>
        </button>
        <ChevronDown
          className="pointer-events-none absolute top-3 right-3 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        {isOpen && (
          <div className="absolute top-full right-0 left-0 z-30 mt-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-navy-900">
            {searchable && (
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value)
                    setActiveIndex(0)
                  }}
                  onKeyDown={handleSearchKeyDown}
                  placeholder={`Search ${label.toLowerCase()}...`}
                  aria-label={`Search ${label}`}
                  aria-controls={`${id}-listbox`}
                  aria-autocomplete="list"
                  aria-activedescendant={
                    filteredOptions[activeIndex] ? `${id}-option-${activeIndex}` : undefined
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-navy-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
                />
              </div>
            )}
            <ul
              id={`${id}-listbox`}
              role="listbox"
              aria-label={label}
              className="mt-1 max-h-48 overflow-y-auto"
            >
              {filteredOptions.length ? (
                filteredOptions.map((option, index) => (
                  <li key={option.value} role="presentation">
                    <button
                      id={`${id}-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={option.value === value}
                      tabIndex={searchable ? -1 : 0}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => chooseOption(option)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${
                        index === activeIndex
                          ? 'bg-teal-50 text-navy-900 dark:bg-navy-800 dark:text-white'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-navy-800'
                      }`}
                    >
                      <span>{option.label}</span>
                      {option.value === value && (
                        <Check className="ml-2 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400">
                  No matches found.
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export function SignupProfileFields({ idPrefix, values, errors, onChange }) {
  return (
    <section className="grid gap-2 rounded-xl border border-teal-200/80 bg-gradient-to-br from-[#EDF5FD] via-[#F8FBFF] to-[#E6FAF5] p-3 shadow-sm ring-1 ring-navy-900/5 dark:border-teal-500/30 dark:from-navy-950 dark:via-[#0D2342] dark:to-[#0B2E3C] dark:ring-white/10 sm:col-span-2 sm:grid-cols-2">
      <div className="sm:col-span-2 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
          Personalize your scheme matches
        </h3>
      </div>

      <ProfileSelect
        className="min-w-0"
        id={`${idPrefix}-state`}
        name="state"
        label="State / Union Territory"
        icon={MapPin}
        value={values.state}
        onChange={onChange}
        placeholder="Choose your state"
        options={STATES_AND_UTS.filter((state) => state !== 'All India / Central Schemes').map(
          (state) => ({ value: state, label: state })
        )}
      />
      <ProfileSelect
        className="min-w-0"
        id={`${idPrefix}-education`}
        name="educationLevel"
        label="Education level"
        icon={GraduationCap}
        value={values.educationLevel}
        onChange={onChange}
        placeholder="Choose your level"
        options={EDUCATION_LEVELS}
        searchable={false}
      />
    </section>
  )
}
