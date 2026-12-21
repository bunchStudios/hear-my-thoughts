import { formatMoney, LOCALE_INFO } from "@/lib/locale"
import { STATUS_LABEL, type Order } from "@/lib/commerce/types"
import { METHOD_INFO } from "@/lib/commerce/shipping"
import { StatusTimeline } from "@/components/account/StatusTimeline"

export function OrderDetail({ order }: { order: Order }) {
  const l = order.locale
  const intl = LOCALE_INFO[l].intl
  const a = order.address
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <div className="rounded-[20px] bg-surface p-6 brutal">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Status</h2>
            <span className="rounded-full border-[1.5px] border-foreground bg-doodle-yellow px-3 py-1 font-hand text-sm font-extrabold">{STATUS_LABEL[order.status].toLowerCase()}</span>
          </div>
          <StatusTimeline order={order} intl={intl} />
        </div>
        <div className="rounded-[20px] bg-surface p-6 brutal">
          <h2 className="mb-4 text-xl font-bold">Items</h2>
          <ul className="flex flex-col divide-y divide-foreground/15">
            {order.lines.map((li) => (
              <li key={`${li.slug}-${li.coverId}`} className="flex justify-between gap-4 py-3">
                <span><span className="font-semibold">{li.name}</span> <span className="text-muted-foreground">· {li.coverName} × {li.qty}</span></span>
                <span className="tabular font-semibold">{formatMoney(li.unitPrice * li.qty, l)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="rounded-[20px] bg-cream p-6 brutal">
          <h2 className="mb-3 text-lg font-bold">Delivering to</h2>
          <p className="text-ink-soft">{a.name}<br />{a.line1}{a.line2 && <><br />{a.line2}</>}<br />{a.city}{a.region ? `, ${a.region}` : ""} {a.postcode}</p>
          <p className="mt-3 text-sm text-muted-foreground">{METHOD_INFO[l][order.method].label} · {METHOD_INFO[l][order.method].window}</p>
        </div>
        <dl className="flex flex-col gap-2 rounded-[20px] bg-surface p-6 text-[15px] brutal">
          <div className="flex justify-between"><dt>Items</dt><dd className="tabular">{formatMoney(order.totals.items, l)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular">{order.totals.shipping === 0 ? "Free" : formatMoney(order.totals.shipping, l)}</dd></div>
          <div className="mt-1 flex justify-between border-t-[1.5px] border-foreground pt-2 text-lg font-bold"><dt>Total paid</dt><dd className="tabular">{formatMoney(order.totals.total, l)}</dd></div>
        </dl>
      </div>
    </div>
  )
}
