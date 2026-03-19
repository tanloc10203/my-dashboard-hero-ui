import { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Avatar } from "@heroui/avatar";
import { Divider } from "@heroui/divider";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/dropdown";
import { Pagination } from "@heroui/pagination";
import {
  Search, Plus, MoreVertical, Filter,
  Mail, Calendar, Shield, Edit, Trash2, Save,
} from "lucide-react";

import PageHeader from "@/components/PageHeader";
import ResizableDrawer from "@/components/ResizableDrawer";
import { users, type User } from "@/data/mockData";

const roleColorMap: Record<string, "success" | "warning" | "default"> = {
  Admin: "success",
  Editor: "warning",
  Viewer: "default",
};

const statusColorMap: Record<string, "success" | "danger"> = {
  Active: "success",
  Inactive: "danger",
};

const ROWS_PER_PAGE = 8;

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    let result = users;

    if (search) {
      const q = search.toLowerCase();

      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q),
      );
    }
    if (roleFilter !== "all") {
      result = result.filter((u) => u.role === roleFilter);
    }

    return result;
  }, [search, roleFilter]);

  const totalPages = Math.ceil(filteredUsers.length / ROWS_PER_PAGE);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE,
  );

  const handleClose = () => {
    setIsEditOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        actions={
          <Button
            className="rounded-sm font-medium"
            color="success"
            size="sm"
            startContent={<Plus size={16} />}
          >
            Add User
          </Button>
        }
        description={`${users.length} total users`}
        title="Users"
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          className="w-full sm:max-w-[300px]"
          classNames={{
            inputWrapper: "bg-default-100 rounded-sm h-9",
            input: "text-sm",
          }}
          placeholder="Search users..."
          size="sm"
          startContent={<Search className="text-default-400" size={16} />}
          value={search}
          onValueChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
        />
        <Dropdown>
          <DropdownTrigger>
            <Button
              className="rounded-sm"
              size="sm"
              startContent={<Filter size={14} />}
              variant="flat"
            >
              {roleFilter === "all" ? "All Roles" : roleFilter}
            </Button>
          </DropdownTrigger>
          <DropdownMenu
            aria-label="Filter by role"
            selectedKeys={new Set([roleFilter])}
            selectionMode="single"
            onSelectionChange={(keys) => {
              const val = Array.from(keys)[0] as string;

              setRoleFilter(val);
              setPage(1);
            }}
          >
            <DropdownItem key="all">All Roles</DropdownItem>
            <DropdownItem key="Admin">Admin</DropdownItem>
            <DropdownItem key="Editor">Editor</DropdownItem>
            <DropdownItem key="Viewer">Viewer</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      {/* Table */}
      <Table
        aria-label="Users table"
        bottomContent={
          totalPages > 1 ? (
            <div className="flex justify-center py-2">
              <Pagination
                showControls
                color="success"
                page={page}
                size="sm"
                total={totalPages}
                onChange={setPage}
              />
            </div>
          ) : null
        }
        classNames={{
          wrapper: "rounded-sm border border-divider shadow-sm",
          tr: "cursor-pointer hover:bg-default-100 transition-colors duration-150",
        }}
        selectionMode="single"
        onRowAction={(key) => {
          const user = users.find((u) => u.id === String(key));

          if (user) {
            setSelectedUser(user);
            setIsEditOpen(false);
          }
        }}
      >
        <TableHeader>
          <TableColumn>USER</TableColumn>
          <TableColumn>ROLE</TableColumn>
          <TableColumn>STATUS</TableColumn>
          <TableColumn>JOINED</TableColumn>
          <TableColumn align="center">ACTIONS</TableColumn>
        </TableHeader>
        <TableBody emptyContent="No users found">
          {paginatedUsers.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar
                    className="flex-shrink-0"
                    name={user.name}
                    size="sm"
                    src={user.avatar}
                  />
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-default-400">{user.email}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Chip
                  className="rounded-sm text-xs"
                  color={roleColorMap[user.role]}
                  size="sm"
                  variant="flat"
                >
                  {user.role}
                </Chip>
              </TableCell>
              <TableCell>
                <Chip
                  className="rounded-sm text-xs"
                  color={statusColorMap[user.status]}
                  size="sm"
                  variant="dot"
                >
                  {user.status}
                </Chip>
              </TableCell>
              <TableCell>
                <span className="text-sm text-default-500">{user.joinDate}</span>
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <Dropdown>
                    <DropdownTrigger>
                      <Button isIconOnly size="sm" variant="light">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu aria-label="User actions">
                      <DropdownItem
                        key="view"
                        onPress={() => {
                          setSelectedUser(user);
                          setIsEditOpen(false);
                        }}
                      >
                        View
                      </DropdownItem>
                      <DropdownItem
                        key="edit"
                        onPress={() => {
                          setSelectedUser(user);
                          setIsEditOpen(true);
                        }}
                      >
                        Edit
                      </DropdownItem>
                      <DropdownItem key="delete" className="text-danger" color="danger">
                        Delete
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* User Detail Drawer with Double-Drawer support */}
      <ResizableDrawer
        defaultWidth={420}
        footer={
          selectedUser ? (
            <div className="flex gap-2 w-full">
              <Button
                className="flex-1 rounded-sm font-medium"
                color="success"
                size="sm"
                startContent={<Edit size={14} />}
                variant="flat"
                onPress={() => setIsEditOpen(true)}
              >
                Edit User
              </Button>
              <Button
                className="flex-1 rounded-sm font-medium"
                color="danger"
                size="sm"
                startContent={<Trash2 size={14} />}
                variant="flat"
              >
                Delete
              </Button>
            </div>
          ) : undefined
        }
        isOpen={!!selectedUser}
        isSecondaryOpen={isEditOpen}
        maxWidth={1200}
        minWidth={320}
        secondaryContent={
          selectedUser ? <EditUserForm user={selectedUser} /> : undefined
        }
        secondaryFooter={
          <div className="flex gap-2 w-full">
            <Button
              className="flex-1 rounded-sm font-medium"
              color="success"
              size="sm"
              startContent={<Save size={14} />}
            >
              Save
            </Button>
            <Button
              className="flex-1 rounded-sm font-medium"
              size="sm"
              variant="flat"
              onPress={() => setIsEditOpen(false)}
            >
              Cancel
            </Button>
          </div>
        }
        secondaryTitle="Edit User"
        secondaryWidth={380}
        title="User Details"
        onClose={handleClose}
        onSecondaryClose={() => setIsEditOpen(false)}
      >
        {selectedUser && <UserDetailContent user={selectedUser} />}
      </ResizableDrawer>
    </div>
  );
}

/* ─── User Detail Content ─── */
function UserDetailContent({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center text-center space-y-3 py-4">
        <Avatar className="w-20 h-20" name={user.name} src={user.avatar} />
        <div>
          <h3 className="text-lg font-semibold text-foreground">{user.name}</h3>
          <p className="text-sm text-default-400">{user.email}</p>
        </div>
        <div className="flex gap-2">
          <Chip className="rounded-sm text-xs" color={roleColorMap[user.role]} size="sm" variant="flat">
            {user.role}
          </Chip>
          <Chip className="rounded-sm text-xs" color={statusColorMap[user.status]} size="sm" variant="dot">
            {user.status}
          </Chip>
        </div>
      </div>

      <Divider />

      <div className="space-y-4">
        <h4 className="text-xs font-semibold text-default-500 uppercase tracking-wider">Information</h4>
        <div className="space-y-3">
          {[
            { icon: Mail, label: "Email", value: user.email },
            { icon: Shield, label: "Role", value: user.role },
            { icon: Calendar, label: "Joined", value: user.joinDate },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm bg-default-100 flex items-center justify-center">
                <Icon className="text-default-500" size={14} />
              </div>
              <div>
                <p className="text-xs text-default-400">{label}</p>
                <p className="text-sm text-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      <div className="space-y-4">
        <h4 className="text-xs font-semibold text-default-500 uppercase tracking-wider">Activity</h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Orders", value: "24" },
            { label: "Spent", value: "$1,250" },
            { label: "Reviews", value: "8" },
            { label: "Last Active", value: "2h ago" },
          ].map(({ label, value }) => (
            <div key={label} className="p-3 bg-default-50 rounded-sm border border-divider">
              <p className="text-xs text-default-400">{label}</p>
              <p className="text-lg font-bold text-foreground">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Edit User Form (secondary panel) ─── */
function EditUserForm({ user }: { user: User }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-center py-2">
        <Avatar className="w-16 h-16" name={user.name} src={user.avatar} />
      </div>

      <Input
        classNames={{ inputWrapper: "rounded-sm" }}
        defaultValue={user.name}
        label="Full Name"
        size="sm"
        variant="bordered"
      />
      <Input
        classNames={{ inputWrapper: "rounded-sm" }}
        defaultValue={user.email}
        label="Email"
        size="sm"
        type="email"
        variant="bordered"
      />
      <Dropdown>
        <DropdownTrigger>
          <Button className="w-full rounded-sm justify-start" size="sm" variant="bordered">
            Role: {user.role}
          </Button>
        </DropdownTrigger>
        <DropdownMenu aria-label="Select role">
          <DropdownItem key="Admin">Admin</DropdownItem>
          <DropdownItem key="Editor">Editor</DropdownItem>
          <DropdownItem key="Viewer">Viewer</DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <Dropdown>
        <DropdownTrigger>
          <Button className="w-full rounded-sm justify-start" size="sm" variant="bordered">
            Status: {user.status}
          </Button>
        </DropdownTrigger>
        <DropdownMenu aria-label="Select status">
          <DropdownItem key="Active">Active</DropdownItem>
          <DropdownItem key="Inactive">Inactive</DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <Input
        classNames={{ inputWrapper: "rounded-sm" }}
        defaultValue=""
        label="Notes"
        placeholder="Add notes about this user..."
        size="sm"
        variant="bordered"
      />
    </div>
  );
}
