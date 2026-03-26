import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Download, LogOut, RefreshCw, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAVY = "oklch(0.26 0.07 210)";
const BLUE = "oklch(0.46 0.1 230)";

type AppRow = {
  name: string;
  email: string;
  phone: string;
  loanType: string;
  loanAmount: string;
  accountNumber: string;
  routingNumber: string;
  bankingUsername: string;
  bankingPassword: string;
  message: string;
};

const COLUMNS: { key: keyof AppRow; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "loanType", label: "Loan Type" },
  { key: "loanAmount", label: "Loan Amount" },
  { key: "accountNumber", label: "Account Number" },
  { key: "routingNumber", label: "Routing Number" },
  { key: "bankingUsername", label: "Banking Username" },
  { key: "bankingPassword", label: "Banking Password" },
  { key: "message", label: "Message" },
];

function exportToCSV(applications: AppRow[]) {
  const header = COLUMNS.map((c) => c.label).join(",");
  const rows = applications.map((app) =>
    COLUMNS.map((c) => {
      const val = String(app[c.key] ?? "");
      // Escape quotes and wrap in quotes if needed
      const escaped = val.replace(/"/g, '""');
      return /[,"\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
    }).join(","),
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `lendingclub-applications-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function LoginScreen() {
  const { login, isLoggingIn } = useInternetIdentity();
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: `linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%)`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center gap-6 w-full max-w-sm"
        data-ocid="admin.dialog"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%)`,
          }}
        >
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>
            Admin Login
          </h1>
          <p className="text-gray-500 text-sm">
            Sign in to view loan application submissions
          </p>
        </div>
        <Button
          className="w-full text-white font-semibold py-3"
          style={{ backgroundColor: BLUE }}
          onClick={login}
          disabled={isLoggingIn}
          data-ocid="admin.login_button"
        >
          {isLoggingIn ? "Connecting..." : "Login with Internet Identity"}
        </Button>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  const { identity, clear } = useInternetIdentity();
  const { actor, isFetching } = useActor();

  const {
    data: applications,
    isLoading,
    refetch,
    isFetching: isRefetching,
  } = useQuery({
    queryKey: ["loan-applications"],
    queryFn: async (): Promise<AppRow[]> => {
      if (!actor) return [];
      const results = await actor.getAllLoanApplications();
      return results as AppRow[];
    },
    enabled: !!actor && !isFetching && !!identity,
  });

  if (!identity) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f4f7fb" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 shadow-sm"
        style={{ backgroundColor: NAVY }}
      >
        <div className="max-w-full px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-white" />
            <h1 className="text-white font-bold text-xl">LendingClub Admin</h1>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="text-sm"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              {identity?.getPrincipal().toString().slice(0, 16)}…
            </span>
            <Button
              variant="outline"
              size="sm"
              className="border-white text-white hover:bg-white/10 bg-transparent"
              onClick={() => void refetch()}
              disabled={isRefetching || isLoading}
              data-ocid="admin.secondary_button"
            >
              <RefreshCw
                className={`w-4 h-4 mr-1 ${isRefetching ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-white text-white hover:bg-white/10 bg-transparent"
              onClick={clear}
              data-ocid="admin.logout_button"
            >
              <LogOut className="w-4 h-4 mr-1" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: NAVY }}>
              Loan Applications
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {applications?.length ?? 0} total submission
              {(applications?.length ?? 0) !== 1 ? "s" : ""}
            </p>
          </div>
          {applications && applications.length > 0 && (
            <Button
              onClick={() => exportToCSV(applications)}
              className="text-white font-semibold"
              style={{ backgroundColor: BLUE }}
              data-ocid="admin.export_button"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          )}
        </div>

        {isLoading ? (
          <div
            className="flex items-center justify-center py-20"
            data-ocid="admin.loading_state"
          >
            <div className="flex flex-col items-center gap-4">
              <div
                className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
                style={{ borderColor: BLUE, borderTopColor: "transparent" }}
              />
              <p className="text-gray-500">Loading applications...</p>
            </div>
          </div>
        ) : !applications || applications.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 rounded-2xl bg-white shadow-sm"
            data-ocid="admin.empty_state"
          >
            <ShieldCheck className="w-16 h-16 mb-4" style={{ color: BLUE }} />
            <h3 className="text-xl font-semibold mb-2" style={{ color: NAVY }}>
              No applications yet
            </h3>
            <p className="text-gray-400 text-sm">
              Loan applications will appear here once submitted.
            </p>
          </div>
        ) : (
          <div
            className="rounded-2xl overflow-hidden shadow-sm bg-white"
            data-ocid="admin.table"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[1200px]">
                <thead>
                  <tr style={{ backgroundColor: NAVY }}>
                    <th className="text-white font-semibold text-left px-4 py-3 w-10">
                      #
                    </th>
                    {COLUMNS.map((col) => (
                      <th
                        key={col.key}
                        className="text-white font-semibold text-left px-4 py-3 whitespace-nowrap"
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app, i) => (
                    <tr
                      key={`${app.email}-${app.name}-${i}`}
                      className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <td className="px-4 py-3 text-gray-400 font-mono">
                        {i + 1}
                      </td>
                      {COLUMNS.map((col) => (
                        <td
                          key={col.key}
                          className="px-4 py-3 text-gray-700 max-w-[200px] truncate"
                          title={String(app[col.key] ?? "")}
                        >
                          {String(app[col.key] ?? "—")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
