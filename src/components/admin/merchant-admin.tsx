"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Edit,
  MoreHorizontal,
  Delete,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Label } from "../../components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  CreateMerchantRequest,
  MerchantAPI,
  MerchantResponse,
} from "@/data/backoffice/merchant";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

// interface MerchantManagementProps {
//   data: MerchantResponse[];
// }

export function MerchantManagement() {
  // const { data: initialMerchants } = props;
  const [merchants, setMerchants] = useState<MerchantResponse[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [selectedMerchant, setSelectedMerchant] =
    useState<MerchantResponse | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [formData, setFormData] = useState<CreateMerchantRequest>({
    name: "",
    is_active: true,
  });
  const [submitLoading, setSubmitLoading] = useState(false);
  const { data: session } = useSession();

  console.log("Session data:", session);

  // Load merchants on component mount
  useEffect(() => {
    loadMerchants();
    // setMerchants(initialMerchants);
  }, []);

  const loadMerchants = async () => {
    try {
      setLoading(true);
      const data = await MerchantAPI.getAll();
      setMerchants(data);
    } catch (error) {
      console.error("Failed to load merchants:", error);
      alert("Failed to load merchants. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  // filter Merchant
  const filteredMerchants = merchants.filter((merchant) => {
    const matchesSearch = merchant.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && merchant.is_active) ||
      (statusFilter === "inactive" && !merchant.is_active);
    return matchesSearch && matchStatus;
  });

  // create Merchant
  const handleCreate = async () => {
    if (!formData.name) {
      toast.error("Merchant name is required");
      return;
    }

    try {
      setSubmitLoading(true);
      const newMerchant = await MerchantAPI.create({
        ...formData,
        is_active: true,
      });
      setMerchants((prev) => [...prev, newMerchant]);
      toast.success("Merchant created successfully");
      setIsCreateDialogOpen(false);
      setFormData({ name: "", is_active: true });
      loadMerchants();
    } catch (error) {
      console.error("Failed to create merchant:", error);
      toast.error("Failed to create merchant");
    } finally {
      setSubmitLoading(false);
    }
  };

  // Edit merchant
  const handleEdit = async () => {
    if (!selectedMerchant || !formData.name.trim()) {
      toast.error("Merchant name is required");
      return;
    }

    try {
      setSubmitLoading(true);
      await MerchantAPI.update(selectedMerchant.id, {
        name: formData.name,
      });
      toast.success("Merchant updated successfully");
      setIsEditDialogOpen(false);
      setSelectedMerchant(null);
      setFormData({ name: "", is_active: true });
      loadMerchants();
    } catch (error) {
      console.error("Failed to update merchant:", error);
      toast.error("Failed to update merchant. Please try again.");
    } finally {
      setSubmitLoading(false);
    }
  };

  // Delete merchant
  const handleDelete = async (merchant: MerchantResponse) => {
    if (
      !confirm(
        `Are you sure you want to delete "${merchant.name}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      await MerchantAPI.delete(merchant.id);
      toast.success("Merchant deleted successfully");
      loadMerchants();
    } catch (error) {
      console.error("Failed to delete merchant:", error);
      toast.error("Failed to delete merchant. Please try again.");
    }
  };

  const openEditDialog = (merchant: MerchantResponse) => {
    setSelectedMerchant(merchant);
    setFormData({ name: merchant.name, is_active: merchant.is_active });
    setIsEditDialogOpen(true);
  };

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="space-y-6 bg-none px-6 pt-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Merchant Management</h1>
          <p className="text-muted-foreground">Manage business merchants</p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Merchant
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search Merchants</CardTitle>
          <CardDescription>Find merchants by name</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Merchants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Merchants ({filteredMerchants.length})</CardTitle>
          <CardDescription>
            Manage merchant accounts and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">Loading merchants...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead>Updated Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMerchants.map((merchant) => (
                  <TableRow key={merchant.id}>
                    <TableCell className="font-medium">
                      {merchant.name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={merchant.is_active ? "default" : "secondary"}
                      >
                        {merchant.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>{merchant.created_by}</TableCell>
                    <TableCell>{formatDate(merchant.created_at)}</TableCell>
                    <TableCell>
                      {formatDate(merchant.updated_at ?? "")}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => openEditDialog(merchant)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                          // onClick={() => handleToggleStatus(merchant)}
                          >
                            {merchant.is_active ? (
                              <>
                                <EyeOff className="mr-2 h-4 w-4" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 h-4 w-4" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(merchant)}
                            className="text-destructive"
                          >
                            <Delete className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Create Merchant Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Merchant</DialogTitle>
            <DialogDescription>
              Add a new merchant to the system
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="create-name">Merchant Name</Label>
              <Input
                id="create-name"
                placeholder="Enter merchant name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={submitLoading}>
              {submitLoading ? "Creating..." : "Create Merchant"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Merchant Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Merchant</DialogTitle>
            <DialogDescription>Update merchant information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Merchant Name</Label>
              <Input
                id="edit-name"
                placeholder="Enter merchant name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleEdit} disabled={submitLoading}>
              {submitLoading ? "Updating..." : "Update Merchant"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
