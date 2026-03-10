'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { MarksTable } from './MarksTable';
import { Skeleton } from '@/components/ui/skeleton';

interface Student {
  _id: string;
  name: string;
  studentId: string;
  email: string;
  phoneNumber?: string;
  createdAt: string;
}

interface Mark {
  _id: string;
  studentId: string;
  subject: string;
  marks: number;
  totalMarks: number;
  createdAt: string;
}

interface StudentRowProps {
  student: Student;
  onMarksUpdated: () => void;
}

export function StudentRow({ student, onMarksUpdated }: StudentRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [stats, setStats] = useState({
    totalMarks: 0,
    averageMarks: 0,
    subjectCount: 0,
  });

  useEffect(() => {
    fetchMarks();
  }, []);

  useEffect(() => {
    if (expanded && marks.length === 0) {
      fetchMarks();
    }
  }, [expanded]);

  const fetchMarks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `/api/marks?studentId=${student.studentId}`
      );
      if (response.data.success) {
        setMarks(response.data.data);
        setStats(response.data.stats);
      }
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAdded = async () => {
    await fetchMarks();
    onMarksUpdated();
  };

  return (
    <>
      <TableRow className="hover:bg-primary/5 transition-colors">
        <TableCell className="w-12 p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="w-8 h-8 p-0"
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4 text-primary" />
            ) : (
              <ChevronDown className="h-4 w-4 text-primary" />
            )}
          </Button>
        </TableCell>
        <TableCell className="font-semibold text-foreground max-w-xs truncate">{student.name}</TableCell>
        <TableCell className="text-muted-foreground text-sm hidden sm:table-cell">{student.studentId}</TableCell>
        <TableCell className="text-muted-foreground text-xs hidden md:table-cell">{student.email}</TableCell>
        <TableCell className="text-muted-foreground text-xs hidden lg:table-cell">
          {student.phoneNumber || '-'}
        </TableCell>
        <TableCell className="text-sm font-semibold text-primary hidden sm:table-cell">
          {loading ? <Skeleton className="h-4 w-12" /> : stats.totalMarks.toFixed(1)}
        </TableCell>
        <TableCell className="text-sm font-semibold text-primary hidden sm:table-cell">
          {loading ? <Skeleton className="h-4 w-12" /> : stats.averageMarks.toFixed(1)}
        </TableCell>
        <TableCell className="text-xs text-muted-foreground hidden sm:table-cell">
          {new Date(student.createdAt).toLocaleDateString()}
        </TableCell>
      </TableRow>
      {expanded && (
        <TableRow className="bg-primary/2 hover:bg-primary/2">
          <TableCell colSpan={8} className="p-0">
            <div className="p-6 bg-blue-50/50 dark:bg-blue-950/10">
              {loading ? (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : (
                <MarksTable
                  studentId={student.studentId}
                  studentName={student.name}
                  marks={marks}
                  stats={stats}
                  onMarkAdded={handleMarkAdded}
                />
              )}
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}
