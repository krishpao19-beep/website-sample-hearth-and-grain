import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {
  MenuItem,
  PickupDay,
  PickupWindow,
  PreOrderSubmission,
} from '../types';

interface PreOrderSectionProps {
  items: MenuItem[];
  orderQuantities: Record<string, number>;
  maxQtyPerItem?: number;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearOrder: () => void;
}

interface FieldErrors {
  items?: string;
  name?: string;
  email?: string;
  phone?: string;
}

const PICKUP_WINDOWS: PickupWindow[] = [
  '8:00–10:00 AM',
  '10:00 AM–12:00 PM',
  '12:00–2:00 PM',
];

function getNextWeekendDates(): {
  Saturday: string;
  Sunday: string;
  defaultDay: PickupDay;
} {
  const now = new Date();
  const day = now.getDay(); // 0=Sun .. 6=Sat

  const sat = new Date(now);
  const sun = new Date(now);

  if (day === 0) {
    // Visiting on Sunday: offer Sunday (today) and next Saturday
    sat.setDate(now.getDate() + 6);
  } else {
    // Visiting Mon-Sat: offer Saturday (today if Sat) and Sunday (tomorrow if Sat)
    const daysToSat = 6 - day;
    sat.setDate(now.getDate() + daysToSat);
    sun.setDate(now.getDate() + daysToSat + 1);
  }

  const fmt = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return {
    Saturday: fmt(sat),
    Sunday: fmt(sun),
    defaultDay: day === 0 ? 'Sunday' : 'Saturday',
  };
}

export function PreOrderSection({
  items,
  orderQuantities,
  maxQtyPerItem = 8,
  onUpdateQuantity,
  onClearOrder,
}: PreOrderSectionProps) {
  const weekendDates = useMemo(() => getNextWeekendDates(), []);
  const [pickupDay, setPickupDay] = useState<PickupDay>(
    () => weekendDates.defaultDay
  );
  const [pickupWindow, setPickupWindow] =
    useState<PickupWindow>('8:00–10:00 AM');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<PreOrderSubmission | null>(
    null
  );
  const [copiedRef, setCopiedRef] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const selectedItems = useMemo(
    () =>
      items
        .filter((item) => !item.soldOut && (orderQuantities[item.id] || 0) > 0)
        .map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: orderQuantities[item.id] || 0,
        })),
    [items, orderQuantities]
  );

  const estimatedTotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const validate = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (selectedItems.length === 0) {
      errs.items = 'Please select at least one loaf or pastry to reserve.';
    }
    if (customerName.trim().length < 2) {
      errs.name = 'Please enter your full name for the pickup shelf.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(customerEmail.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    const digits = customerPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }
    return errs;
  };

  useEffect(() => {
    if (selectedItems.length > 0 && fieldErrors.items) {
      setFieldErrors((prev) => ({ ...prev, items: undefined }));
    }
  }, [selectedItems.length, fieldErrors.items]);

  useEffect(() => {
    if (confirmation && confirmationRef.current) {
      confirmationRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      confirmationRef.current.focus({ preventScroll: true });
    }
  }, [confirmation]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    const prefix = pickupDay === 'Saturday' ? 'SAT' : 'SUN';
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const submission: PreOrderSubmission = {
      referenceCode: `HG-${prefix}-${randomCode}`,
      pickupDay,
      pickupDateLabel: `${pickupDay}, ${weekendDates[pickupDay]}`,
      pickupWindow,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      notes: notes.trim() || undefined,
      items: selectedItems,
      total: estimatedTotal,
      createdAt: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setConfirmation(submission);
    onClearOrder();
  };

  const handleCopyRef = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.referenceCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard may be unavailable in some contexts
    }
  };

  return (
    <section
      id="preorder"
      className="py-14 sm:py-20 bg-linen/60 border-b border-oat/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-terracotta-accent">
            Skip the 11 AM Sell-Out
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
            Weekend Pre-Order &amp; Loaf Reservation
          </h2>
          <p className="text-charcoal text-base">
            Reserve your loaves and pastries ahead of time, then walk up to our
            express pickup shelf. No online payment required—pay at pickup.
          </p>
        </div>

        {confirmation ? (
          <div
            ref={confirmationRef}
            tabIndex={-1}
            className="max-w-2xl rounded-2xl bg-white border border-oat shadow-sm p-6 sm:p-8 space-y-6 animate-fade-up focus:outline-none"
            aria-live="polite"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-sage-bg text-sage-text flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-sage-bg text-sage-text text-xs font-semibold">
                  Pay at Pickup
                </div>
                <h3 className="font-serif text-2xl font-semibold text-espresso">
                  We&apos;ve set your bake aside, {confirmation.customerName}!
                </h3>
                <p className="text-sm text-charcoal">
                  Show your reference code at the express pickup shelf. We&apos;ve
                  saved your reservation under{' '}
                  <span className="font-medium text-espresso">
                    {confirmation.customerEmail}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-linen border border-oat p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-rye">
                  Order Reference
                </p>
                <p className="font-mono text-xl font-bold text-espresso">
                  {confirmation.referenceCode}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-oat hover:bg-parchment text-xs font-medium text-espresso transition-colors cursor-pointer"
              >
                {copiedRef ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-sage-text" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-oat/80 p-3.5 space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-rye">
                  Pickup Slot
                </p>
                <p className="font-semibold text-espresso">
                  {confirmation.pickupDateLabel}
                </p>
                <p className="text-charcoal">{confirmation.pickupWindow}</p>
              </div>
              <div className="rounded-xl border border-oat/80 p-3.5 space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-rye">
                  Contact
                </p>
                <p className="font-semibold text-espresso">
                  {confirmation.customerName}
                </p>
                <p className="text-charcoal">{confirmation.customerPhone}</p>
              </div>
            </div>

            {confirmation.notes && (
              <div className="rounded-xl border border-oat/80 bg-cream/60 p-3.5 space-y-1 text-sm">
                <p className="text-xs font-mono uppercase tracking-wider text-rye">
                  Pickup Note
                </p>
                <p className="text-espresso">{confirmation.notes}</p>
              </div>
            )}

            <div className="space-y-2 border-t border-oat pt-4">
              <p className="text-xs font-mono uppercase tracking-wider text-rye">
                Reserved Items
              </p>
              <ul className="space-y-1.5 text-sm">
                {confirmation.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between text-espresso"
                  >
                    <span>
                      {item.quantity} &times; {item.name}
                    </span>
                    <span className="font-mono">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-2 border-t border-oat/70 font-semibold text-base text-espresso">
                <span>Estimated Total (Pay at Pickup)</span>
                <span className="font-mono">
                  ${confirmation.total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setCustomerName('');
                setCustomerEmail('');
                setCustomerPhone('');
                setNotes('');
              }}
              className="px-5 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Start Another Pre-Order
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Item Selector & Pickup Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* Step 1: Select Items */}
              <div className="rounded-2xl bg-white border border-oat p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      1. Choose Your Loaves &amp; Pastries
                    </h3>
                    <span className="text-xs text-rye">
                      (max {maxQtyPerItem} per item)
                    </span>
                  </div>
                  <span className="text-xs font-mono text-rye">
                    {selectedItems.reduce((s, i) => s + i.quantity, 0)} selected
                  </span>
                </div>

                <div className="divide-y divide-oat/60">
                  {items.map((item) => {
                    const qty = orderQuantities[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className={`w-12 h-12 rounded-lg object-cover border border-oat shrink-0 ${
                              item.soldOut ? 'grayscale-[35%] opacity-75' : ''
                            }`}
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p
                                className={`text-sm font-medium ${
                                  item.soldOut
                                    ? 'text-soldout-text line-through'
                                    : 'text-espresso'
                                }`}
                              >
                                {item.name}
                              </p>
                              {item.soldOut && (
                                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-full bg-soldout-bg text-soldout-text border border-soldout-border">
                                  Sold Out
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-mono text-rye">
                              ${item.price.toFixed(2)} · {item.category}
                            </p>
                          </div>
                        </div>

                        {item.soldOut ? (
                          <span className="text-xs text-soldout-text shrink-0">
                            Unavailable
                          </span>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              disabled={qty === 0}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="w-8 h-8 rounded-full border border-oat bg-cream hover:bg-parchment disabled:opacity-40 text-espresso flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center font-mono text-sm font-semibold text-espresso">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              disabled={qty >= maxQtyPerItem}
                              aria-label={`Increase ${item.name} quantity`}
                              className="w-8 h-8 rounded-full border border-terracotta bg-terracotta hover:bg-terracotta-hover disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Pickup Day, Window, & Contact */}
              <div className="rounded-2xl bg-white border border-oat p-5 sm:p-6 space-y-5">
                <h3 className="font-serif text-xl font-semibold text-espresso">
                  2. Pickup Day &amp; Contact Details
                </h3>

                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rye">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pickup Day</span>
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Saturday', 'Sunday'] as PickupDay[]).map((day) => {
                      const active = pickupDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setPickupDay(day)}
                          aria-pressed={active}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-terracotta bg-terracotta/5 ring-1 ring-terracotta'
                              : 'border-oat bg-cream/50 hover:bg-linen'
                          }`}
                        >
                          <p className="font-semibold text-sm text-espresso">
                            {day}
                          </p>
                          <p className="text-xs font-mono text-rye">
                            {weekendDates[day]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rye">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pickup Window</span>
                  </span>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {PICKUP_WINDOWS.map((win) => {
                      const active = pickupWindow === win;
                      return (
                        <button
                          key={win}
                          type="button"
                          onClick={() => setPickupWindow(win)}
                          aria-pressed={active}
                          className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            active
                              ? 'border-terracotta bg-terracotta text-white'
                              : 'border-oat bg-cream/50 text-espresso hover:bg-linen'
                          }`}
                        >
                          {win}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label
                      htmlFor="po-name"
                      className="block text-xs font-medium text-charcoal mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="po-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            name: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? 'po-name-error' : undefined
                      }
                      placeholder="Alex Rivera"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-cream/50 text-sm text-espresso placeholder:text-rye/70 ${
                        fieldErrors.name
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-oat'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="po-name-error"
                        className="mt-1 text-xs text-red-600"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="po-phone"
                      className="block text-xs font-medium text-charcoal mb-1"
                    >
                      Mobile Phone *
                    </label>
                    <input
                      id="po-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            phone: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? 'po-phone-error' : undefined
                      }
                      placeholder="(503) 555-0199"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-cream/50 text-sm text-espresso placeholder:text-rye/70 ${
                        fieldErrors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-oat'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p
                        id="po-phone-error"
                        className="mt-1 text-xs text-red-600"
                      >
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="po-email"
                    className="block text-xs font-medium text-charcoal mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="po-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => {
                      setCustomerEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          email: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'po-email-error' : undefined
                    }
                    placeholder="alex@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border bg-cream/50 text-sm text-espresso placeholder:text-rye/70 ${
                      fieldErrors.email
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-oat'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="po-email-error"
                      className="mt-1 text-xs text-red-600"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="po-notes"
                    className="block text-xs font-medium text-charcoal mb-1"
                  >
                    Optional Note (e.g., slice loaf, allergy note)
                  </label>
                  <input
                    id="po-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Please slice the Danish rye if possible"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-oat bg-cream/50 text-sm text-espresso placeholder:text-rye/70"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl bg-white border border-oat shadow-sm p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-oat">
                  <div className="flex items-center gap-2">
                    <ShoppingBag
                      className="w-4 h-4 text-terracotta-accent"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      Order Summary
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-sage-bg text-sage-text font-medium">
                    Pay at pickup
                  </span>
                </div>

                {selectedItems.length === 0 ? (
                  <p className="text-sm text-rye py-4 text-center">
                    Your reservation bag is empty. Add loaves or pastries from
                    the list or menu to get started.
                  </p>
                ) : (
                  <ul className="space-y-2.5 text-sm">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-espresso"
                      >
                        <span>
                          <span className="font-mono font-semibold">
                            {item.quantity}&times;
                          </span>{' '}
                          {item.name}
                        </span>
                        <span className="font-mono">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-3 border-t border-oat space-y-1.5 text-sm">
                  <div className="flex justify-between text-charcoal">
                    <span>Pickup</span>
                    <span className="font-medium text-espresso">
                      {pickupDay}, {weekendDates[pickupDay]} · {pickupWindow}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 text-base font-semibold text-espresso">
                    <span>Estimated Total</span>
                    <span className="font-mono text-xl">
                      ${estimatedTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {(fieldErrors.items ||
                  fieldErrors.name ||
                  fieldErrors.email ||
                  fieldErrors.phone) && (
                  <div
                    role="alert"
                    className="rounded-xl bg-terracotta/10 border border-terracotta/30 p-3.5 space-y-1"
                  >
                    {(
                      Object.values(fieldErrors).filter(Boolean) as string[]
                    ).map((err) => (
                      <p
                        key={err}
                        className="text-xs font-medium text-terracotta"
                      >
                        &bull; {err}
                      </p>
                    ))}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-medium text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
                >
                  Reserve My Weekend Order
                </button>

                <p className="text-xs text-rye text-center">
                  No card needed today. Held until 2:00 PM on your pickup day.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
