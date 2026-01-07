import { Sidebar } from "@/components/Sidebar";
import { useResearch } from "@/hooks/use-data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Quote, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { format } from "date-fns";

export default function Research() {
  const { data: publications, isLoading } = useResearch();
  const [search, setSearch] = useState("");

  const filtered = publications?.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.authors.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-display text-primary">Research & Publications</h1>
            <p className="text-muted-foreground mt-1">Track departmental research output and citations.</p>
          </div>
          <div className="w-72 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search papers or authors..." 
              className="pl-9 bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4">
          {isLoading ? (
            <div>Loading...</div>
          ) : filtered?.map((pub) => (
            <Card key={pub.id} className="hover:shadow-md transition-all border-border/50">
              <CardContent className="p-6">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-primary/5 text-primary hover:bg-primary/10">
                        {pub.department}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(pub.publicationDate), "MMMM d, yyyy")}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2 font-display text-foreground">{pub.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 italic">
                      Published in <span className="font-semibold text-foreground not-italic">{pub.journal}</span>
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground/80">
                      <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
                        {pub.authors.charAt(0)}
                      </div>
                      {pub.authors}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-right">
                    <div className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-amber-100">
                      <Quote className="w-3 h-3" />
                      {pub.citationCount} Citations
                    </div>
                    <div className="p-2 bg-muted/20 rounded text-muted-foreground">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
