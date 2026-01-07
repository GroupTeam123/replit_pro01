import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { useAcademic, useCreateAcademic } from "@/hooks/use-data";
import { useAuth } from "@/hooks/use-auth";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { insertAcademicSchema } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

const formSchema = insertAcademicSchema.extend({
  totalStudents: z.coerce.number().min(0),
  passPercentage: z.coerce.number().min(0).max(100),
  year: z.coerce.number(),
});

type FormData = z.infer<typeof formSchema>;

export default function Academic() {
  const { data: records, isLoading } = useAcademic();
  const { role } = useAuth();
  const createMutation = useCreateAcademic();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      department: "Computer Science",
      semester: "Fall 2024",
      averageGrade: "B+",
      year: 2024,
    }
  });

  const onSubmit = (data: FormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setIsOpen(false);
        form.reset();
        toast({ title: "Success", description: "Academic record added successfully" });
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  const filteredRecords = records?.filter(r => 
    r.department.toLowerCase().includes(search.toLowerCase()) || 
    r.semester.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display text-primary">Academic Performance</h1>
            <p className="text-muted-foreground mt-1">Manage grades, enrollment, and student success metrics.</p>
          </div>
          {role !== 'viewer' && (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white gap-2 shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4" /> Add Record
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Add Academic Record</DialogTitle>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Department</Label>
                      <Input {...form.register("department")} placeholder="e.g. Science" />
                    </div>
                    <div className="space-y-2">
                      <Label>Year</Label>
                      <Input type="number" {...form.register("year")} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Semester</Label>
                    <Input {...form.register("semester")} placeholder="e.g. Fall 2024" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Total Students</Label>
                      <Input type="number" {...form.register("totalStudents")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Pass %</Label>
                      <Input type="number" {...form.register("passPercentage")} />
                    </div>
                    <div className="space-y-2">
                      <Label>Avg Grade</Label>
                      <Input {...form.register("averageGrade")} />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={createMutation.isPending}>
                    {createMutation.isPending ? "Saving..." : "Save Record"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="bg-white rounded-xl border border-border/50 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border/50 flex gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search departments..." 
                className="pl-9 bg-muted/30 border-none focus-visible:ring-1"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2 text-muted-foreground">
              <Filter className="w-4 h-4" /> Filter
            </Button>
          </div>

          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="font-semibold">Department</TableHead>
                <TableHead className="font-semibold">Semester</TableHead>
                <TableHead className="font-semibold text-right">Students</TableHead>
                <TableHead className="font-semibold text-right">Pass Rate</TableHead>
                <TableHead className="font-semibold text-center">Avg Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8">Loading...</TableCell></TableRow>
              ) : filteredRecords?.length === 0 ? (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
              ) : (
                filteredRecords?.map((record) => (
                  <TableRow key={record.id} className="hover:bg-muted/10 transition-colors">
                    <TableCell className="font-medium">{record.department}</TableCell>
                    <TableCell className="text-muted-foreground">{record.semester} {record.year}</TableCell>
                    <TableCell className="text-right tabular-nums">{record.totalStudents}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      <span className={record.passPercentage > 90 ? "text-green-600 font-bold" : "text-foreground"}>
                        {record.passPercentage}%
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-muted font-mono text-xs">
                        {record.averageGrade}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
