import { Sidebar } from "@/components/Sidebar";
import { MetricCard } from "@/components/MetricCard";
import { 
  Users, BookOpen, GraduationCap, Building, 
  TrendingUp, Activity 
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from "recharts";
import { useAcademic, useResearch, useFinancials } from "@/hooks/use-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const COLORS = ['#1e293b', '#dc2626', '#f59e0b', '#10b981'];

export default function Dashboard() {
  const { data: academic } = useAcademic();
  const { data: research } = useResearch();
  const { data: financials } = useFinancials();

  // Mock aggregates
  const totalStudents = academic?.reduce((acc, curr) => acc + curr.totalStudents, 0) || 0;
  const totalResearch = research?.length || 0;
  const avgGrade = "3.6"; // Mock calculated
  const totalBudget = financials?.reduce((acc, curr) => acc + curr.budget, 0) || 0;
  
  // Format budget for display
  const formattedBudget = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumSignificantDigits: 3
  }).format(totalBudget);

  const chartData = academic?.map(item => ({
    name: item.department,
    students: item.totalStudents,
    passRate: item.passPercentage
  })) || [];

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-display text-primary mb-2">Executive Dashboard</h1>
            <p className="text-muted-foreground">Overview of key performance indicators for Academic Year 2024-2025</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-primary/60">Last Updated</p>
            <p className="font-mono text-sm">Oct 26, 2024 • 09:42 AM</p>
          </div>
        </header>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard 
            title="Total Students" 
            value={totalStudents.toLocaleString()} 
            icon={<Users className="w-6 h-6" />}
            trend={{ value: 12, isPositive: true }}
            color="navy"
          />
          <MetricCard 
            title="Avg GPA" 
            value={avgGrade} 
            icon={<GraduationCap className="w-6 h-6" />}
            trend={{ value: 2.1, isPositive: true }}
            color="emerald"
          />
          <MetricCard 
            title="Research Papers" 
            value={totalResearch} 
            icon={<BookOpen className="w-6 h-6" />}
            trend={{ value: 5, isPositive: true }}
            color="crimson"
          />
          <MetricCard 
            title="Total Budget" 
            value={formattedBudget} 
            icon={<TrendingUp className="w-6 h-6" />}
            trend={{ value: 1.2, isPositive: false }}
            color="gold"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="lg:col-span-2 border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Student Performance by Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: '#f1f5f9'}}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                    />
                    <Bar dataKey="students" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Secondary Chart */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-xl">Budget Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full flex items-center justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="students"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-primary"></div> Academic</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-600"></div> Research</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Infra</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
