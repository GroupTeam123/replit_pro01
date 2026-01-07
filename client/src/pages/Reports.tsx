import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { useReports, useCreateReport, useUpdateReport } from "@/hooks/use-data";
import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { 
  Plus, FileText, Calendar, MoreVertical, 
  CheckCircle2, Clock, Eye 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Card, CardContent, CardFooter, CardHeader 
} from "@/components/ui/card";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Report } from "@shared/schema";

export default function Reports() {
  const { data: reports, isLoading } = useReports();
  const createMutation = useCreateReport();
  const updateMutation = useUpdateReport();
  const { role } = useAuth();
  const { toast } = useToast();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [, setLocation] = useLocation();

  const handleCreate = () => {
    if (!newTitle) return;
    createMutation.mutate({
      title: newTitle,
      department: "General", // Default for now
      content: [], // Empty blocks
      status: "pending",
    }, {
      onSuccess: (data) => {
        setIsCreateOpen(false);
        setNewTitle("");
        toast({ title: "Success", description: "Report draft created" });
        setLocation(`/reports/${data.id}/edit`);
      }
    });
  };

  const handleStatusChange = (id: number, status: 'approved' | 'under_review') => {
    updateMutation.mutate({ id, status }, {
      onSuccess: () => toast({ title: "Status Updated", description: `Report marked as ${status}` })
    });
  };

  const statusColors = {
    pending: "bg-gray-100 text-gray-600 hover:bg-gray-100",
    under_review: "bg-amber-100 text-amber-700 hover:bg-amber-100",
    approved: "bg-green-100 text-green-700 hover:bg-green-100",
  };

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-display text-primary">Annual Reports</h1>
            <p className="text-muted-foreground mt-1">Draft, review, and publish departmental reports.</p>
          </div>
          {role !== 'viewer' && (
            <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white gap-2 shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4" /> Create New Report
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Start New Report</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Report Title</Label>
                    <Input 
                      placeholder="e.g. Engineering Annual Review 2024" 
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                    />
                  </div>
                  <Button className="w-full" onClick={handleCreate} disabled={createMutation.isPending || !newTitle}>
                    {createMutation.isPending ? "Creating..." : "Start Building"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <p>Loading reports...</p>
          ) : reports?.map((report) => (
            <Card key={report.id} className="group hover:shadow-lg transition-all duration-300 border-border/60">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="bg-primary/5 p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <Link href={`/reports/${report.id}/edit`}>
                        <DropdownMenuItem>Edit Report</DropdownMenuItem>
                      </Link>
                      {role === 'super_admin' && (
                        <>
                          <DropdownMenuItem onClick={() => handleStatusChange(report.id, 'approved')}>
                            Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(report.id, 'under_review')}>
                            Request Review
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{report.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{report.department}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>Created {format(new Date(report.createdAt || new Date()), "MMM d, yyyy")}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-0 flex justify-between items-center border-t border-dashed border-border/50 mt-4 p-4 bg-muted/20">
                <Badge variant="secondary" className={statusColors[report.status as keyof typeof statusColors]}>
                  {report.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                  {report.status === 'under_review' && <Eye className="w-3 h-3 mr-1" />}
                  {report.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                  {report.status.replace('_', ' ')}
                </Badge>
                <Link href={`/reports/${report.id}/edit`}>
                  <Button variant="link" className="text-primary text-xs font-semibold px-0">
                    Open Editor &rarr;
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
