import { GraduationCap, MapPin, Phone, Sparkles } from 'lucide-react'
import { EDUCATION_LEVELS, SCHEME_CATEGORIES, STATES_AND_UTS } from '../data/options'

const fieldClass =
  'block w-full rounded-xl border bg-white py-2.5 pr-3 pl-10 text-sm text-navy-900 focus:outline-none focus:ring-2 dark:bg-navy-950 dark:text-slate-100'

function ProfileSelect({
  id,
  name,
  label,
  icon: Icon,
  value,
  onChange,
  options,
  placeholder,
  className = '',
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-xs font-semibold text-navy-900 dark:text-slate-100">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Icon
          className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
          className={`${fieldClass} appearance-none border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400 ${
            value ? '' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export function SignupProfileFields({ idPrefix, values, errors, onChange }) {
  return (
    <section className="grid gap-2 rounded-xl border border-teal-100 bg-teal-50/50 p-3 dark:border-teal-500/20 dark:bg-teal-500/5 sm:col-span-2 sm:grid-cols-2">
      <div className="sm:col-span-2 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
          Personalize your scheme matches
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:mt-0 dark:text-slate-400">
          Optional details help us find opportunities relevant to you.
        </p>
      </div>

      <div className="min-w-0">
        <label
          htmlFor={`${idPrefix}-phone`}
          className="block text-xs font-semibold text-navy-900 dark:text-slate-100"
        >
          Phone Number <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <div className="relative mt-1.5">
          <Phone
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
            className={`${fieldClass} ${
              errors.phone
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200 dark:border-rose-500 dark:focus:ring-rose-500/20'
                : 'border-slate-300 focus:border-teal-600 focus:ring-teal-500/20 dark:border-slate-700 dark:focus:border-teal-400'
            }`}
          />
        </div>
        {errors.phone && (
          <p
            id={`${idPrefix}-phone-error`}
            role="alert"
            className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
          >
            {errors.phone}
          </p>
        )}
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
      />
      <ProfileSelect
        className="min-w-0"
        id={`${idPrefix}-interest`}
        name="category"
        label="Main scheme interest"
        icon={Sparkles}
        value={values.category}
        onChange={onChange}
        placeholder="Choose an interest"
        options={SCHEME_CATEGORIES}
      />
    </section>
  )
}
