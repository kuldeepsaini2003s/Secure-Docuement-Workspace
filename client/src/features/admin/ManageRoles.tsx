import { toast } from "react-toastify";
import Select from "../../components/ui/Select.js";
import DataTable from "../../components/DataTable.js";
import { Loading, ErrorView } from "../../components/ui/StateViews.js";
import useFetch from "../../hooks/useFetch.js";
import { listUsers, changeRole } from "./admin.api.js";
import { getErrorMessage } from "../../lib/apiError.js";
import { useAuth } from "../../context/AuthContext.js";
import { AdminUser } from "../../types/admin.js";

const roleOptions = [
  { label: "admin", value: "admin" },
  { label: "editor", value: "editor" },
  { label: "viewer", value: "viewer" },
];

const ManageRoles = () => {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useFetch<AdminUser[]>(listUsers);
  const users = data || [];

  const handleChange = async (id: string, role: string) => {
    try {
      await changeRole(id, role);
      toast.success("Role updated");
      refetch();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} />;

  return (
    <DataTable
      rows={users}
      rowKey={(row) => row.id}
      templateColumns="1.4fr 1.8fr 1fr"
      columns={[
        {
          header: "Name",
          render: (row) => (
            <span className="text-sm text-slate-900">
              {row.name}
              {row.id === user?.id && (
                <span className="ml-1 text-xs text-slate-400">(You)</span>
              )}
            </span>
          ),
        },
        { header: "Email", render: (row) => <span className="text-sm text-slate-500">{row.email}</span> },
        {
          header: "Role",
          render: (row) => (
            <Select
              value={row.role}
              options={roleOptions}
              onChange={(e) => handleChange(row.id, e.target.value)}
              className="h-9"
              disabled={row.id === user?.id}
            />
          ),
        },
      ]}
    />
  );
};

export default ManageRoles;
