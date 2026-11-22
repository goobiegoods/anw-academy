import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { tuitionPrices } from "@/lib/billing";
import TuitionCheckout from "@/components/dashboard/TuitionCheckout";
export default async function Billing() {
  const user = await getCurrentUser();
  if (!user) return null;
  const prices = tuitionPrices();
  const courses = await prisma.course.findMany({
    where: { status: "published", OR: [{ slug: { in: Object.keys(prices) } }, { stripePriceId: { not: null } }] },
    select: { id: true, title: true },
  });
  const orders = process.env.STRIPE_SECRET_KEY
    ? await prisma.tuitionOrder.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
      })
    : [];
  return (
    <div className="max-w-2xl space-y-7">
      <h1 className="font-display text-3xl">Tuition & Enrollment</h1>
      <section className="border border-gold/20 bg-night-raised p-6">
        {courses.length ? (
          <TuitionCheckout courses={courses} />
        ) : (
          <p>
            Tuition checkout is not enabled. Contact the registrar about
            enrollment; no payment is being collected here.
          </p>
        )}
      </section>
      <h2 className="font-display text-xl">Payment Record</h2>
      {orders.map((o) => (
        <div key={o.id} className="border p-5 text-sm">
          {o.status} ·{" "}
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: o.currency,
          }).format(o.amount / 100)}{" "}
          · {o.createdAt.toLocaleDateString("en-US")}
        </div>
      ))}
      {!orders.length && (
        <p className="text-sm">No tuition payments recorded.</p>
      )}
      <p className="text-sm text-parchment/75">
        Returning from checkout does not confirm payment. Course access is
        granted only after a verified payment notification.
      </p>
    </div>
  );
}
