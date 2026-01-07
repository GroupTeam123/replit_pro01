import { Sidebar } from "@/components/Sidebar";
import { useFinancials } from "@/hooks/use-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Wallet, TrendingDown, TrendingUp } from "lucide-react";

export default function Financials() {
  const { data: records, isLoading } = useFinancials();

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <h1 className="text-3xl font-display text-primary mb-2">Financial Overview</h1>
        <p className="text-muted-foreground mb-8">Budget vs. Actual expenditure tracking.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl border border-border/50 shadow-sm overflow-hidden">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Budget</TableHead>
                  <TableHead className="text-right">Actual</TableHead>
                  <TableHead className="text-right">Variance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? <TableRow><TableCell colSpan={5}>Loading...</TableCell></TableRow> : 
                  records?.map(record => {
                    const variance = record.budget - record.actual;
                    const isPositive = variance >= 0;
                    return (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">{record.department}</TableCell>
                        <TableCell>{record.category}</TableCell>
                        <TableCell className="text-right font-mono">${record.budget.toLocaleString()}</TableCell>
                        <TableCell className="text-right font-mono">${record.actual.toLocaleString()}</TableCell>
                        <TableCell className={`text-right font-mono font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          {isPositive ? '+' : ''}{variance.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    );
                  })
                }
              </TableBody>
            </Table>
          </div>

          <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground border-none">
              <CardHeader>
                <CardTitle className="text-primary-foreground flex items-center gap-2">
                  <Wallet className="w-5 h-5" /> Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-white/60 text-sm">Total Budget</p>
                    <p className="text-2xl font-bold font-mono">$1,250,000</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Total Spent</p>
                    <p className="text-2xl font-bold font-mono">$980,450</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
               <CardHeader><CardTitle className="text-base">Quick Stats</CardTitle></CardHeader>
               <CardContent className="space-y-4">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-green-100 text-green-700 rounded-lg"><TrendingDown className="w-4 h-4"/></div>
                   <div>
                     <p className="text-sm font-medium">Under Budget</p>
                     <p className="text-xs text-muted-foreground">3 Departments</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-red-100 text-red-700 rounded-lg"><TrendingUp className="w-4 h-4"/></div>
                   <div>
                     <p className="text-sm font-medium">Over Budget</p>
                     <p className="text-xs text-muted-foreground">1 Department</p>
                   </div>
                 </div>
               </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
