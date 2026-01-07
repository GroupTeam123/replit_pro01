import { Sidebar } from "@/components/Sidebar";
import { useInfrastructure } from "@/hooks/use-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, CheckCircle, Clock, Construction } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Infrastructure() {
  const { data: items, isLoading } = useInfrastructure();

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <h1 className="text-3xl font-display text-primary mb-2">Campus Infrastructure</h1>
        <p className="text-muted-foreground mb-8">Ongoing and completed capital projects.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <p>Loading...</p>
          ) : items?.map((item) => (
            <Card key={item.id} className="overflow-hidden border-border/50">
              <div className="h-3 bg-primary/10">
                <div 
                  className={`h-full ${item.status === 'Completed' ? 'bg-green-500' : 'bg-amber-500'}`} 
                  style={{ width: item.status === 'Completed' ? '100%' : '60%' }} 
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <BadgeIcon status={item.status} />
                  <span className="text-xs font-mono font-bold text-muted-foreground">
                    ${(item.cost / 100).toLocaleString()}
                  </span>
                </div>
                <CardTitle className="text-lg leading-tight">{item.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium text-muted-foreground">
                    <span>Progress</span>
                    <span>{item.status === 'Completed' ? '100%' : '60%'}</span>
                  </div>
                  <Progress value={item.status === 'Completed' ? 100 : 60} className="h-2" />
                </div>
                <div className="mt-4 pt-4 border-t border-dashed border-border/50 text-xs text-muted-foreground flex items-center gap-2">
                  <Building2 className="w-3 h-3" />
                  {item.department} Department
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}

function BadgeIcon({ status }: { status: string }) {
  if (status === 'Completed') {
    return <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Completed</span>;
  }
  if (status === 'In Progress') {
    return <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center gap-1"><Construction className="w-3 h-3" /> In Progress</span>;
  }
  return <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> Planned</span>;
}
