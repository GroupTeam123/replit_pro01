import { useEffect, useState } from "react";
import { useParams, Link } from "wouter";
import { useReport, useUpdateReport } from "@/hooks/use-data";
import { Sidebar } from "@/components/Sidebar";
import { 
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent 
} from "@dnd-kit/core";
import { 
  arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable 
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, GripVertical, Plus, Trash2, Image as ImageIcon, BarChart as ChartIcon, Type } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Report } from "@shared/schema";

// --- Types for Report Blocks ---
type BlockType = 'text' | 'image' | 'chart';
interface Block {
  id: string;
  type: BlockType;
  content: string;
}

// --- Sortable Item Component ---
function SortableBlock({ 
  block, onDelete, onChange 
}: { 
  block: Block; 
  onDelete: (id: string) => void; 
  onChange: (id: string, content: string) => void; 
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: block.id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="group relative mb-4">
      <div className="absolute left-[-40px] top-4 opacity-0 group-hover:opacity-100 transition-opacity cursor-move" {...listeners} {...attributes}>
        <div className="p-2 hover:bg-muted rounded-md text-muted-foreground">
          <GripVertical className="w-5 h-5" />
        </div>
      </div>
      
      <Card className="p-6 relative border-border/50 shadow-sm hover:shadow-md transition-all">
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute right-2 top-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => onDelete(block.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>

        {block.type === 'text' && (
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-primary uppercase tracking-wider">
              <Type className="w-3 h-3" /> Text Block
            </div>
            <Textarea 
              value={block.content} 
              onChange={(e) => onChange(block.id, e.target.value)}
              placeholder="Write your report content here..."
              className="min-h-[120px] resize-none border-none bg-muted/10 focus-visible:ring-0 text-lg leading-relaxed font-serif"
            />
          </div>
        )}

        {block.type === 'image' && (
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-blue-600 uppercase tracking-wider">
              <ImageIcon className="w-3 h-3" /> Image Block
            </div>
            {block.content ? (
              <img src={block.content} alt="Report visual" className="w-full h-64 object-cover rounded-md" />
            ) : (
              <div className="h-48 bg-muted/20 border-2 border-dashed border-muted-foreground/20 rounded-lg flex flex-col items-center justify-center text-muted-foreground">
                <ImageIcon className="w-10 h-10 mb-2 opacity-20" />
                <p className="text-sm">Image placeholder (Upload not implemented in demo)</p>
              </div>
            )}
          </div>
        )}

        {block.type === 'chart' && (
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-emerald-600 uppercase tracking-wider">
              <ChartIcon className="w-3 h-3" /> Chart Integration
            </div>
            <div className="h-64 bg-emerald-50/50 border border-emerald-100 rounded-lg flex items-center justify-center">
              <p className="text-emerald-700 font-medium">Interactive Chart: {block.content || "Student Enrollment Growth"}</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function ReportBuilder() {
  const { id } = useParams();
  const reportId = Number(id);
  const { data: report, isLoading } = useReport(reportId);
  const updateMutation = useUpdateReport();
  const { toast } = useToast();

  const [blocks, setBlocks] = useState<Block[]>([]);

  // Sync initial data
  useEffect(() => {
    if (report?.content) {
      // Cast the jsonb content to Block[] safely
      setBlocks(report.content as unknown as Block[]);
    }
  }, [report]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addBlock = (type: BlockType) => {
    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      content: type === 'chart' ? 'Annual Performance' : ''
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlockContent = (id: string, content: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const handleSave = () => {
    updateMutation.mutate({ 
      id: reportId, 
      content: blocks as any // jsonb cast
    }, {
      onSuccess: () => toast({ title: "Saved", description: "Report content updated successfully" })
    });
  };

  if (isLoading) return <div className="p-8">Loading builder...</div>;

  return (
    <div className="flex bg-muted/20 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 flex flex-col h-screen">
        {/* Toolbar Header */}
        <header className="h-16 bg-white border-b border-border/50 flex items-center justify-between px-8 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <Link href="/reports">
              <Button variant="ghost" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
            </Link>
            <div>
              <h1 className="font-bold text-lg">{report?.title}</h1>
              <p className="text-xs text-muted-foreground">Editing Mode • Last saved just now</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2" onClick={() => window.print()}>
              Export PDF
            </Button>
            <Button onClick={handleSave} disabled={updateMutation.isPending} className="gap-2 bg-primary">
              <Save className="w-4 h-4" /> 
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Canvas */}
          <div className="flex-1 overflow-y-auto p-12 bg-muted/10">
            <div className="max-w-3xl mx-auto min-h-[800px] bg-white shadow-2xl rounded-xl p-16 print:shadow-none print:w-full">
              <div className="mb-12 border-b-2 border-primary/10 pb-8 text-center">
                <h1 className="text-4xl font-display font-bold text-primary mb-4">{report?.title}</h1>
                <p className="text-lg text-muted-foreground uppercase tracking-widest">{report?.department} Department</p>
              </div>

              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                  {blocks.map((block) => (
                    <SortableBlock 
                      key={block.id} 
                      block={block} 
                      onDelete={removeBlock}
                      onChange={updateBlockContent}
                    />
                  ))}
                </SortableContext>
              </DndContext>

              {blocks.length === 0 && (
                <div className="text-center py-20 border-2 border-dashed border-muted rounded-xl bg-muted/20 text-muted-foreground">
                  <p>Drag blocks here or use the sidebar to add content.</p>
                </div>
              )}
            </div>
          </div>

          {/* Tools Sidebar */}
          <aside className="w-80 bg-white border-l border-border/50 p-6 flex flex-col shadow-xl z-20">
            <h3 className="font-display font-bold text-lg mb-6">Content Blocks</h3>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-auto py-4 hover:bg-muted/50 hover:border-primary/50 transition-all"
                onClick={() => addBlock('text')}
              >
                <div className="p-2 bg-primary/10 rounded text-primary"><Type className="w-4 h-4" /></div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Text Paragraph</p>
                  <p className="text-xs text-muted-foreground">Rich text content area</p>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-auto py-4 hover:bg-muted/50 hover:border-primary/50 transition-all"
                onClick={() => addBlock('chart')}
              >
                <div className="p-2 bg-emerald-100 rounded text-emerald-600"><ChartIcon className="w-4 h-4" /></div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Data Chart</p>
                  <p className="text-xs text-muted-foreground">Embed visual analytics</p>
                </div>
              </Button>

              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-auto py-4 hover:bg-muted/50 hover:border-primary/50 transition-all"
                onClick={() => addBlock('image')}
              >
                <div className="p-2 bg-blue-100 rounded text-blue-600"><ImageIcon className="w-4 h-4" /></div>
                <div className="text-left">
                  <p className="font-semibold text-sm">Image / Media</p>
                  <p className="text-xs text-muted-foreground">Photos and diagrams</p>
                </div>
              </Button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
