import ManageRoles from "../features/admin/ManageRoles.js";

const AdminPage = () => {
  return (
    <div>
      <div className="mb-4">
        <h1 className="text-lg font-medium text-slate-900">Admin</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Manage users and their roles.
        </p>
      </div>
      <ManageRoles />
    </div>
  );
};

export default AdminPage;
