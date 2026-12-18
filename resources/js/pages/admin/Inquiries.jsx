import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import {
  Loader2, Trash2, RefreshCw, Search, Clock, ChevronDown, Inbox, Mail, MailOpen,
  Phone, CalendarDays,
} from "lucide-react";

function StatCard({ icon: Icon, tile, value, label, sub }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 flex items-start gap-3.5">
      <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tile}`}>
        <Icon className="w-5 h-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-gray-500 font-medium">{label}</span>
        <span className="block text-2xl font-black text-[#064e83] leading-tight">{value}</span>
        <span className="block text-[11px] text-gray-400 mt-0.5">{sub}</span>
      </span>
    </div>
  );
}

export default function Inquiries() {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const searchTimer = useRef(null);

  const load = (p = page, search = q) => {
    setLoading(true);
    const params = new URLSearchParams({ page: p, per_page: perPage });
    if (filter === "unread") params.set("unread", "1");
    if (search.trim()) params.set("q", search.trim());
    axios
      .get(`/api/inquiries?${params}`)
      .then(({ data }) => {
        setData(data.inquiries);
        setStats(data.stats);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(page); }, [page, perPage, filter]);

  // Debounced server-side search.
  const onSearch = (value) => {
    setQ(value);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => { setPage(1); load(1, value); }, 500);
  };

  const changeFilter = (value) => {
    setFilter(value);
    setPage(1);
  };

  const handleToggleRead = async (inquiry) => {
    await axios.post(`/api/inquiries/${inquiry.id}/read`, { read: !inquiry.read_at });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this inquiry?")) return;
    await axios.delete(`/api/inquiries/${id}`);
    load();
  };

  const pageItems = useMemo(() => {
    const totalPages = data?.last_page || 1;
    const current = data?.current_page || 1;
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const around = [current - 1, current, current + 1].filter((p) => p > 1 && p < totalPages);
    const items = [1, ...around, totalPages];
    const out = [];
    items.forEach((p, i) => {
      if (i > 0 && p - items[i - 1] > 1) out.push("…");
      out.push(p);
    });
    return out;
  }, [data?.last_page, data?.current_page]);

  return (
    <div>
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-bold text-gray-400 mb-1">
            <span className="text-emerald-600">Inquiries</span> › Website Inquiries
          </p>
          <h1 className="text-2xl font-black text-[#064e83]">Website Inquiries</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Every message sent through a contact form on the website lands here.
          </p>
        </div>
        <button
          onClick={() => load()}
          className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2.5 rounded-xl text-sm font-bold text-gray-600 hover:border-gray-300 shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatCard
            icon={Inbox}
            tile="bg-emerald-50 text-emerald-600"
            label="Total Inquiries"
            value={stats.total}
            sub="All time"
          />
          <StatCard
            icon={Mail}
            tile="bg-[#f17e20]/10 text-[#f17e20]"
            label="Unread"
            value={stats.unread}
            sub={stats.unread ? "Waiting for a reply" : "All caught up"}
          />
          <StatCard
            icon={CalendarDays}
            tile="bg-amber-50 text-amber-500"
            label="Today's Inquiries"
            value={stats.today}
            sub="Received today"
          />
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-2.5 px-4 py-3.5 border-b border-gray-100">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => changeFilter(e.target.value)}
              className="appearance-none w-full pl-3.5 pr-9 py-2 rounded-xl border border-gray-200 text-[13px] font-bold text-gray-600 outline-none focus:border-emerald-500 bg-white cursor-pointer"
            >
              <option value="all">All Inquiries</option>
              <option value="unread">Unread only</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative lg:w-64">
            <input
              value={q}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search inquiries…"
              className="w-full pl-3.5 pr-9 py-2 rounded-xl border border-gray-200 text-[13px] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-white"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {loading && !data ? (
          <div className="flex items-center justify-center py-16 text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading...
          </div>
        ) : !data?.data?.length ? (
          <div className="p-12 text-center text-gray-400">
            <p className="text-lg font-medium">No inquiries found</p>
            <p className="text-sm mt-1">
              {q || filter !== "all"
                ? "Try widening the filters above."
                : "When a visitor sends a message from the website, it shows up here."}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    {["When", "From", "Contact", "Message", "Source", "Actions"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider ${
                          i === 5 ? "text-right" : "text-left"
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.data.map((inquiry) => {
                    const dt = new Date(inquiry.created_at);
                    const unread = !inquiry.read_at;
                    const open = expanded === inquiry.id;
                    return (
                      <tr
                        key={inquiry.id}
                        className={`border-b border-gray-50 transition-colors align-top ${
                          unread ? "bg-[#f17e20]/[0.04] hover:bg-[#f17e20]/[0.07]" : "hover:bg-emerald-50/30"
                        }`}
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="flex items-center gap-2.5">
                            <span className="w-8 h-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                            </span>
                            <span>
                              <span className="block text-sm font-bold text-gray-800">
                                {dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                              </span>
                              <span className="block text-xs text-gray-400">
                                {dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-2">
                            {unread && (
                              <span className="w-2 h-2 rounded-full bg-[#f17e20] shrink-0" title="Unread" />
                            )}
                            <span className={`text-sm text-[#064e83] ${unread ? "font-black" : "font-bold"}`}>
                              {inquiry.name}
                            </span>
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {inquiry.email && (
                            <a
                              href={`mailto:${inquiry.email}`}
                              className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
                            >
                              <Mail className="w-3 h-3 shrink-0" /> {inquiry.email}
                            </a>
                          )}
                          {inquiry.phone && (
                            <a
                              href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}
                              className={`flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline ${
                                inquiry.email ? "mt-1" : ""
                              }`}
                            >
                              <Phone className="w-3 h-3 shrink-0" /> {inquiry.phone}
                            </a>
                          )}
                        </td>
                        <td className="px-4 py-3 min-w-[16rem] max-w-md">
                          {inquiry.subject && (
                            <span className={`block text-sm text-[#064e83] mb-0.5 ${unread ? "font-black" : "font-bold"}`}>
                              {inquiry.subject}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setExpanded(open ? null : inquiry.id)}
                            title={open ? "Collapse" : "Show full message"}
                            className={`block w-full text-left text-sm text-gray-600 whitespace-pre-wrap break-words cursor-pointer ${
                              open ? "" : "line-clamp-2"
                            }`}
                          >
                            {inquiry.message}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          {inquiry.source && (
                            <span className="inline-flex items-center text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                              {inquiry.source}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            onClick={() => handleToggleRead(inquiry)}
                            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center mr-1.5 ${
                              unread
                                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-600"
                                : "bg-gray-100 hover:bg-gray-200 text-gray-500"
                            }`}
                            title={unread ? "Mark as read" : "Mark as unread"}
                          >
                            {unread ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => handleDelete(inquiry.id)}
                            className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 inline-flex items-center justify-center text-red-500"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/30 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-gray-400">
                Showing {data.from ?? 0} to {data.to ?? 0} of {data.total} inquir{data.total === 1 ? "y" : "ies"}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPage(data.current_page - 1)}
                  disabled={data.current_page === 1}
                  className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 disabled:opacity-40 hover:border-emerald-500 transition-colors"
                >
                  <ChevronDown className="w-4 h-4 rotate-90" />
                </button>
                {pageItems.map((p, i) =>
                  p === "…" ? (
                    <span key={`e${i}`} className="px-1 text-gray-400 text-sm">…</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`min-w-[2rem] h-8 px-2 rounded-lg text-sm font-bold transition-colors ${
                        p === data.current_page
                          ? "bg-emerald-600 text-white"
                          : "bg-white border border-gray-200 text-gray-600 hover:border-emerald-500"
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}
                <button
                  onClick={() => setPage(data.current_page + 1)}
                  disabled={data.current_page === data.last_page}
                  className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 disabled:opacity-40 hover:border-emerald-500 transition-colors"
                >
                  <ChevronDown className="w-4 h-4 -rotate-90" />
                </button>
                <select
                  value={perPage}
                  onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}
                  className="ml-2 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-bold text-gray-600 outline-none focus:border-emerald-500"
                >
                  {[10, 25, 50].map((n) => (
                    <option key={n} value={n}>{n} / page</option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
