'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

interface Mark {
  _id: string;
  studentId: string;
  subject: string;
  marks: number;
  totalMarks: number;
  createdAt: string;
}

interface MarksTableProps {
  studentId: string;
  studentName: string;
  marks: Mark[];
  stats: {
    totalMarks: number;
    averageMarks: number;
    subjectCount: number;
  };
  onMarkAdded: () => void;
}

const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Geography', 'Computer Science'];

export function MarksTable({
  studentId,
  studentName,
  marks,
  stats,
  onMarkAdded,
}: MarksTableProps) {
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [subjectMarks, setSubjectMarks] = useState<{ [key: string]: string }>({});

  // Pre-fill existing marks when dialog opens
  useEffect(() => {
    if (openDialog) {
      const existingMarks: { [key: string]: string } = {};
      marks.forEach((mark) => {
        existingMarks[mark.subject] = mark.marks.toString();
      });
      setSubjectMarks(existingMarks);
    } else {
      setSubjectMarks({});
    }
  }, [openDialog, marks]);

  const handleChange = (subject: string, value: string) => {
    setSubjectMarks((prev) => ({
      ...prev,
      [subject]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const promises = SUBJECTS.map(async (subject) => {
        const marksValue = subjectMarks[subject];
        if (!marksValue || marksValue === '') return;

        const marks = parseFloat(marksValue);
        if (marks < 0 || marks > 100) {
          throw new Error(`Marks for ${subject} must be between 0 and 100`);
        }

        return axios.post('/api/marks', {
          studentId,
          subject,
          marksObtained: marks,
        });
      });

      await Promise.all(promises.filter(Boolean));
      toast.success('Marks added successfully!');
      setSubjectMarks({});
      setOpenDialog(false);
      onMarkAdded();
    } catch (error: any) {
      const message =
        error.response?.data?.message || error.message || 'Error adding marks. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/30 p-4 sm:p-5 rounded-lg border border-primary/30 shadow-sm hover:shadow-md transition-all">
          <p className="text-xs sm:text-sm text-muted-foreground font-medium">Total Marks</p>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">
            {stats.totalMarks.toFixed(1)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Out of {stats.subjectCount * 100}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/30 p-4 sm:p-5 rounded-lg border border-primary/30 shadow-sm hover:shadow-md transition-all">
          <p className="text-xs sm:text-sm text-muted-foreground font-medium">Average Marks</p>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">
            {stats.averageMarks.toFixed(1)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Per subject</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/30 p-4 sm:p-5 rounded-lg border border-primary/30 shadow-sm hover:shadow-md transition-all">
          <p className="text-xs sm:text-sm text-muted-foreground font-medium">Subjects</p>
          <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">{stats.subjectCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Total subjects</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Subject Marks</h3>
        <Sheet open={openDialog} onOpenChange={setOpenDialog}>
          <SheetTrigger asChild>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Add Mark
            </Button>
          </SheetTrigger>
          <SheetContent className="flex flex-col p-0">
            <SheetHeader className="px-6 py-4 border-b">
              <SheetTitle>Add Subject Marks - {studentName}</SheetTitle>
              <SheetDescription>
                Enter marks for all subjects (0-100). Leave blank to skip.
              </SheetDescription>
            </SheetHeader>
            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {SUBJECTS.map((subject) => (
                  <div key={subject}>
                    <Label htmlFor={subject} className="text-sm font-medium">{subject}</Label>
                    <Input
                      id={subject}
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={subjectMarks[subject] || ''}
                      onChange={(e) => handleChange(subject, e.target.value)}
                      placeholder="0-100"
                      className="mt-1.5 border-primary/20 focus:border-primary focus:ring-primary/30"
                    />
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t bg-background">
                <Button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium"
                >
                  {loading ? 'Adding Marks...' : 'Add Marks'}
                </Button>
              </div>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <div className="rounded-lg border border-primary/20 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gradient-to-r from-primary/5 to-accent/5 hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10">
              <TableHead className="text-primary font-semibold">Subject</TableHead>
              <TableHead className="text-primary font-semibold">Marks</TableHead>
              <TableHead className="text-primary font-semibold">Grade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marks && marks.length > 0 ? (
              marks.map((mark) => {
                const percentage = mark.marks;
                const getGrade = (marks: number) => {
                  if (marks >= 90) return '🟢 A+';
                  if (marks >= 80) return '🟢 A';
                  if (marks >= 70) return '🟡 B';
                  if (marks >= 60) return '🟠 C';
                  return '🔴 D';
                };
                return (
                  <TableRow key={mark._id} className="hover:bg-primary/5 transition-colors">
                    <TableCell className="font-medium">{mark.subject}</TableCell>
                    <TableCell>
                      <span className="font-semibold text-primary">{mark.marks}</span>
                      <span className="text-muted-foreground text-sm"> / 100</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              percentage >= 80 ? 'bg-green-500' : 
                              percentage >= 60 ? 'bg-yellow-500' : 
                              'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{getGrade(percentage)}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                  <p className="text-sm">No marks added yet</p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
