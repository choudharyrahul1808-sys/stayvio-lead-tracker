"use client";

const summaryCards = [
  {
    label: "Total Leads",
    value: 128,
    description: "Hotels in pipeline",
  },
  {
    label: "Interested",
    value: 42,
    description: "Positive response",
  },
  {
    label: "Follow-ups Due",
    value: 18,
    description: "Need follow-up",
  },
  {
    label: "Converted",
    value: 9,
    description: "Closed clients",
  },
];

const leads = [
  {
    id: "LD-1001",
    hotel: "Hotel Raj Palace",
    city: "Ujjain",
    phone: "9876543210",
    otaStatus: "Listed on MMT",
    gmbStatus: "Needs optimization",
    callStatus: "Interested",
    followUpDate: "2026-05-02",
    notes: "Wants OTA improvement and more direct bookings.",
  },
  {
    id: "LD-1002",
    hotel: "Omkareshwar Stay Inn",
    city: "Omkareshwar",
    phone: "9876501234",
    otaStatus: "Not listed",
    gmbStatus: "Basic profile",
    callStatus: "Follow-up",
    followUpDate: "2026-05-03",
    notes: "Owner asked to call after weekend.",
  },
  {
    id: "LD-1003",
    hotel: "Maheshwar Heritage Rooms",
    city: "Maheshwar",
    phone: "9823456789",
    otaStatus: "Only Booking.com",
    gmbStatus: "Photos missing",
    callStatus: "New",
    followUpDate: "2026-05-04",
    notes: "Good lead. Website missing.",
  },
  {
    id: "LD-1004",
    hotel: "Amarkantak Hill View",
    city: "Amarkantak",
    phone: "9812345678",
    otaStatus: "Listed on Agoda",
    gmbStatus: "Reviews low",
    callStatus: "Converted",
    followUpDate: "2026-05-01",
    notes: "Started basic OTA optimization package.",
  },
];

const statusStyles = {
  Interested: "bg-green-100 text-green-700",
  "Follow-up": "bg-yellow-100 text-yellow-700",
  New: "bg-blue-100 text-blue-700",
  Converted: "bg-purple-100 text-purple-700",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 md:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            StayVio
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Hotel Lead Tracking Dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Track hotel leads, OTA status, Google Business status, call progress,
            follow-up dates, and sales notes in one clean dashboard.
          </p>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className="mt-2 text-3xl font-bold">{card.value}</p>
              <p className="mt-2 text-sm text-slate-500">{card.description}</p>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-xl font-semibold">Recent Hotel Leads</h2>
            <p className="mt-1 text-sm text-slate-500">
              Sample data for your StayVio sales pipeline.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-5 py-3">Hotel Name</th>
                  <th className="px-5 py-3">City</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">OTA Status</th>
                  <th className="px-5 py-3">Google Business</th>
                  <th className="px-5 py-3">Call Status</th>
                  <th className="px-5 py-3">Follow-up Date</th>
                  <th className="px-5 py-3">Notes</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">
                      {lead.hotel}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">{lead.city}</td>
                    <td className="whitespace-nowrap px-5 py-4">{lead.phone}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {lead.otaStatus}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {lead.gmbStatus}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[lead.callStatus] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {lead.callStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {lead.followUpDate}
                    </td>
                    <td className="min-w-64 px-5 py-4">{lead.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
