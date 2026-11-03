import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

/**
 * Workflow Friction Calculator — minimalist, text-first.
 * Estimate the monthly cost of users abandoning a key workflow.
 * Used on the /tools page; safe to embed elsewhere.
 */
export default function WorkflowFrictionCalculator() {
  const [users, setUsers] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<number | null>(null)

  const labelCls = 'mb-2 block text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--ink)]'

  const calculate = () => {
    const u = parseFloat(users.replace(/,/g, ''))
    const d = parseFloat(dropoff)
    const v = parseFloat(value.replace(/,/g, ''))
    if (!isFinite(u) || !isFinite(d) || !isFinite(v) || u < 0 || d < 0 || d > 100 || v < 0) {
      setResult(null)
      return
    }
    setResult(u * (d / 100) * v)
  }

  return (
    <Card>
      <CardContent className="p-7 md:p-10">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
        <div>
          <Label htmlFor="wf-users" className={labelCls}>
            Monthly active users
          </Label>
          <Input
            id="wf-users"
            type="text"
            inputMode="numeric"
            placeholder="5,000"
            value={users}
            onChange={(e) => setUsers(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="wf-dropoff" className={labelCls}>
            Estimated drop-off rate (%)
          </Label>
          <Input
            id="wf-dropoff"
            type="text"
            inputMode="decimal"
            placeholder="12"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="wf-value" className={labelCls}>
            Average customer value ($)
          </Label>
          <Input
            id="wf-value"
            type="text"
            inputMode="decimal"
            placeholder="120"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      </div>
      <Button type="button" size="lg" onClick={calculate} className="mt-8">
        Calculate →
      </Button>
      <div className="mt-8 border-t border-[var(--border)] pt-8" aria-live="polite">
        {result !== null ? (
          <>
            <p className="t-sub max-w-2xl text-[var(--ink)]">
              You are losing approximately{' '}
              <span className="text-[var(--brand)]">
                $
                {result.toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </span>{' '}
              per month to workflow friction — about{' '}
              <span className="text-[var(--brand)]">
                $
                {(result * 12).toLocaleString('en-US', { maximumFractionDigits: 0 })}
              </span>{' '}
              a year.
            </p>
            <p className="mt-4 max-w-2xl text-[13px] text-[var(--text-muted)]">
              How this estimate works: monthly active users × drop-off rate × average customer value. It assumes every
              user who abandons the workflow is a lost customer — an upper bound. Treat the number as the size of the
              question, not the answer: the audit finds how much of it is recoverable.
            </p>
          </>
        ) : (
          <p className="max-w-2xl text-[15px] text-[var(--text-secondary)]">
            Enter the three numbers above to estimate what abandoned workflows cost each month.
          </p>
        )}
      </div>
      </CardContent>
    </Card>
  )
}
